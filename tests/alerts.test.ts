import { describe, expect, it, vi } from 'vitest';
import { alertRequest, alertText, createAlerter, createLimiter, fingerprint, type AlertEvent } from '../lib/alerts';

const ev = (over: Partial<AlertEvent> = {}): AlertEvent => ({ kind: 'error', message: 'boom', stack: 'Error: boom\n    at f (a.js:1:1)', path: '/', build: 'abc1234', ...over });
const ok = () => vi.fn(async () => new Response(null, { status: 204 })) as unknown as typeof fetch & ReturnType<typeof vi.fn>;

describe('error alerts', () => {
    it('does nothing without a webhook', async () => {
        const send = ok();
        expect(await createAlerter({}, send).notify(ev())).toBe('disabled');
        expect(send).not.toHaveBeenCalled();
    });

    it('sends the first occurrence of an error once and drops repeats', async () => {
        const send = ok();
        const a = createAlerter({ url: 'https://hooks.example/x' }, send);
        expect(await a.notify(ev())).toBe('sent');
        expect(await a.notify(ev())).toBe('duplicate');
        expect(await a.notify(ev({ message: 'another' }))).toBe('sent');
        expect(send).toHaveBeenCalledTimes(2);
        expect(fingerprint(ev())).not.toBe(fingerprint(ev({ kind: 'server' })));
    });

    it('limits how many alerts go out per hour, then starts again', async () => {
        let t = 0;
        const send = ok();
        const a = createAlerter({ url: 'https://hooks.example/x', maxPerHour: 2 }, send, () => t);
        expect(await a.notify(ev({ message: '1' }))).toBe('sent');
        expect(await a.notify(ev({ message: '2' }))).toBe('sent');
        expect(await a.notify(ev({ message: '3' }))).toBe('limited');
        t = 3_700_000;
        expect(await a.notify(ev({ message: '3' }))).toBe('sent');
    });

    it('reports a failing channel without throwing', async () => {
        const bad = vi.fn(async () => { throw new Error('offline'); }) as unknown as typeof fetch;
        expect(await createAlerter({ url: 'https://hooks.example/x' }, bad).notify(ev())).toBe('failed');
        const down = vi.fn(async () => new Response(null, { status: 500 })) as unknown as typeof fetch;
        expect(await createAlerter({ url: 'https://hooks.example/x' }, down).notify(ev())).toBe('failed');
    });

    it('formats for Discord, Slack, ntfy and plain JSON, within their size limits', () => {
        expect(JSON.parse(alertRequest(ev(), 'discord').body)).toHaveProperty('content');
        expect(JSON.parse(alertRequest(ev(), 'slack').body)).toHaveProperty('text');
        expect(JSON.parse(alertRequest(ev(), 'json').body).event.message).toBe('boom');
        const n = alertRequest(ev({ kind: 'server' }), 'ntfy', 'Sudoku');
        expect(n.headers.priority).toBe('high');
        expect(n.body).toContain('Server error');
        expect(alertText(ev({ message: 'x'.repeat(5000) })).length).toBeLessThanOrEqual(1800);
        expect(JSON.parse(alertRequest(ev({ message: 'x'.repeat(5000) }), 'discord').body).content.length).toBeLessThanOrEqual(1900);
    });

    it('rate limits the endpoint per minute', () => {
        let t = 0;
        const allow = createLimiter(3, () => t);
        expect([allow(), allow(), allow(), allow()]).toEqual([true, true, true, false]);
        t = 61_000;
        expect(allow()).toBe(true);
    });
});
