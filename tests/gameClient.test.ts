import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); vi.resetModules(); });

it('makes the puzzle on the page when the background worker never answers', async () => {
    vi.useFakeTimers();
    class SilentWorker { onmessage = null; onerror = null; postMessage() {} terminate() {} }
    vi.stubGlobal('Worker', SilentWorker);
    const { newGameAsync } = await import('../lib/gameClient');
    const made = newGameAsync('SILENT-TEST', 2, 'random', 0);
    await vi.advanceTimersByTimeAsync(6100);
    const g = await made;
    expect(g.level).toBe(2);
    expect(g.seed).toBe('SILENT-TEST');
});
