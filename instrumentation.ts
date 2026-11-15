import type { Instrumentation } from 'next';

/** Errors thrown while the server handles a request (a page that fails to render, a route that throws) are logged and alerted too. */
export const onRequestError: Instrumentation.onRequestError = async (err, request) => {
    const e = err as Error & { digest?: string };
    const event = { kind: 'server' as const, message: String(e.message ?? e).slice(0, 300), stack: String(e.stack ?? '').slice(0, 1500), path: request.path.split(/[?#]/)[0].slice(0, 100), build: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) };
    console.error('[server-error]', JSON.stringify({ ...event, digest: e.digest }));
    const { sharedAlerter } = await import('./lib/alerts');
    await sharedAlerter().notify(event);
};
