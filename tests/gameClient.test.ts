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

it('makes the puzzle on the page when the worker answers with something that is not a game', async () => {
    class OddWorker {
        onmessage: ((e: { data: unknown }) => void) | null = null; onerror = null;
        postMessage(m: { id: number }) { queueMicrotask(() => this.onmessage?.({ data: { id: m.id, result: 'old protocol' } })); }
        terminate() {}
    }
    vi.stubGlobal('Worker', OddWorker);
    const { newGameAsync } = await import('../lib/gameClient');
    const g = await newGameAsync('ODD-REPLY', 3, 'random', 0);
    expect(g.level).toBe(3);
});
