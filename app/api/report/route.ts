import { createLimiter, sharedAlerter } from '../../../lib/alerts';
import { parseReport } from '../../../lib/report';

export const dynamic = 'force-dynamic';

const MAX_BYTES = 4096;
const allow = createLimiter(60); // at most 60 reports a minute per server instance

/**
 * Receives an anonymous error report from the app, writes it to the runtime log and, when ERROR_WEBHOOK_URL is set, sends
 * an alert the first time each distinct error is seen. Only this site's own pages may send one, the body is capped at 4 KB,
 * and nothing is stored beyond the log line.
 */
export async function POST(request: Request) {
    const origin = request.headers.get('origin');
    if (origin && new URL(origin).host !== new URL(request.url).host) return new Response(null, { status: 403 });
    if (!allow()) return new Response(null, { status: 429 });
    const text = await request.text();
    if (text.length > MAX_BYTES) return new Response(null, { status: 413 });
    let report = null;
    try { report = parseReport(JSON.parse(text)); } catch { /* not JSON */ }
    if (!report) return new Response(null, { status: 400 });
    console.error('[client-error]', JSON.stringify(report));
    await sharedAlerter().notify(report);
    return new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } });
}
