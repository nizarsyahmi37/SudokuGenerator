/**
 * Alerts for errors. Every report is written to the runtime log (searchable in Vercel under Logs). When the operator sets
 * ERROR_WEBHOOK_URL, the first time each distinct error is seen is also sent there, so it shows up in a chat or phone
 * notification instead of waiting to be noticed. Repeats are dropped, and at most a few alerts go out per hour, so one bug
 * cannot flood the channel. State is kept in memory per server instance, which is enough for that purpose.
 */
export interface AlertEvent {
    kind: 'error' | 'promise' | 'page' | 'server';
    message: string;
    stack: string;
    path: string;
    build?: string;
    agent?: string;
}

export type AlertFormat = 'json' | 'discord' | 'slack' | 'ntfy';
export interface AlertConfig { url?: string; format?: AlertFormat; maxPerHour?: number; site?: string }
export type AlertOutcome = 'sent' | 'duplicate' | 'limited' | 'disabled' | 'failed';

const LABEL: Record<AlertEvent['kind'], string> = { error: 'Script error', promise: 'Unhandled promise', page: 'Page crashed', server: 'Server error' };

export const fingerprint = (e: AlertEvent) => `${e.kind}|${e.message.slice(0, 120)}|${(e.stack.split('\n')[1] ?? '').trim().slice(0, 80)}`;

export function alertText(e: AlertEvent, site = 'Sudoku'): string {
    const lines = [`${site}: ${LABEL[e.kind]} on ${e.path}`, e.message, ...(e.stack ? [e.stack.split('\n').slice(0, 4).join('\n')] : []), ...(e.build ? [`build ${e.build}`] : [])];
    return lines.join('\n').slice(0, 1800);
}

/** The request body and headers for each kind of channel. */
export function alertRequest(e: AlertEvent, format: AlertFormat, site?: string): { body: string; headers: Record<string, string> } {
    const text = alertText(e, site);
    if (format === 'ntfy') return { body: text, headers: { 'content-type': 'text/plain; charset=utf-8', title: `${site ?? 'Sudoku'} error`, priority: e.kind === 'server' ? 'high' : 'default' } };
    const json = format === 'discord' ? { content: text.slice(0, 1900) } : format === 'slack' ? { text } : { text, content: text, event: e };
    return { body: JSON.stringify(json), headers: { 'content-type': 'application/json' } };
}

export function createAlerter(cfg: AlertConfig, send: typeof fetch = fetch, now: () => number = Date.now) {
    const seen = new Set<string>();
    let windowStart = now(), sentInWindow = 0;
    return {
        async notify(e: AlertEvent): Promise<AlertOutcome> {
            if (!cfg.url) return 'disabled';
            const id = fingerprint(e);
            if (seen.has(id)) return 'duplicate';
            if (now() - windowStart > 3_600_000) { windowStart = now(); sentInWindow = 0; }
            if (sentInWindow >= (cfg.maxPerHour ?? 10)) return 'limited';
            seen.add(id);
            if (seen.size > 500) seen.delete(seen.values().next().value as string);
            sentInWindow++;
            try {
                const { body, headers } = alertRequest(e, cfg.format ?? 'json', cfg.site);
                const res = await send(cfg.url, { method: 'POST', body, headers, signal: AbortSignal.timeout(5000) });
                return res.ok ? 'sent' : 'failed';
            } catch {
                return 'failed';
            }
        },
    };
}

/** Allows at most `limit` calls per minute, so a script that loops cannot fill the log. */
export function createLimiter(limit: number, now: () => number = Date.now) {
    let start = now(), n = 0;
    return () => {
        if (now() - start >= 60_000) { start = now(); n = 0; }
        return ++n <= limit;
    };
}

const FORMATS: AlertFormat[] = ['json', 'discord', 'slack', 'ntfy'];

/** The alerter configured from environment variables, created once per server instance. */
let shared: ReturnType<typeof createAlerter> | null = null;
export function sharedAlerter() {
    if (!shared) {
        const f = process.env.ERROR_WEBHOOK_FORMAT as AlertFormat;
        shared = createAlerter({ url: process.env.ERROR_WEBHOOK_URL, format: FORMATS.includes(f) ? f : 'json', site: process.env.NEXT_PUBLIC_SITE_NAME || 'Sudoku' });
    }
    return shared;
}
