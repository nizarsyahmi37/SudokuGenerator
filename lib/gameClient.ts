import { newGame, restore, type Game, type Kind } from './game';
import type { GameReply, GameRequest } from './game.worker';
import type { Level } from './sudoku';

let worker: Worker | null = null;
let broken = false;
let nextId = 1;
const pending = new Map<number, { resolve: (g: Game | null) => void; fail: (e: Error) => void }>();

function getWorker(): Worker | null {
    if (broken || typeof Worker === 'undefined') return null;
    if (worker) return worker;
    try {
        const w = new Worker(new URL('./game.worker.ts', import.meta.url), { type: 'module' });
        w.onmessage = (e: MessageEvent<GameReply>) => {
            const p = pending.get(e.data.id);
            if (!p) return;
            pending.delete(e.data.id);
            const d = e.data as Partial<{ game: Game | null; error: string }>;
            // Anything that is not a game (or an honest null for a save that does not fit) counts as a failure, so the page makes the puzzle itself.
            if (d.error !== undefined || d.game === undefined) p.fail(new Error(d.error ?? 'bad reply')); else p.resolve(d.game);
        };
        w.onmessageerror = () => { w.onerror?.(new ErrorEvent('error')); };
        w.onerror = () => {
            // The worker could not run (blocked, unsupported, failed to load): give up on it and answer everything on the page instead.
            broken = true; worker = null;
            w.terminate();
            for (const p of pending.values()) p.fail(new Error('worker failed'));
            pending.clear();
        };
        worker = w;
        return w;
    } catch {
        broken = true;
        return null;
    }
}

type Req = GameRequest extends infer R ? (R extends { id: number } ? Omit<R, 'id'> : never) : never;

/** How long the background worker gets before the page makes the puzzle itself (a worker that loads but never answers must not leave the board empty). */
const WORKER_PATIENCE_MS = 6000;

function ask(req: Req, local: () => Game | null): Promise<Game | null> {
    const w = getWorker();
    if (!w) return Promise.resolve(local());
    return new Promise<Game | null>((resolve, reject) => {
        const id = nextId++;
        const fallback = () => { try { resolve(local()); } catch (e) { reject(e); } };
        const timer = setTimeout(() => {
            // Silent worker: stop using it for good, then answer on the page.
            if (!pending.delete(id)) return;
            broken = true; worker = null; w.terminate();
            for (const [other, p] of pending) { pending.delete(other); p.fail(new Error('worker stalled')); }
            fallback();
        }, WORKER_PATIENCE_MS);
        pending.set(id, { resolve: (g) => { clearTimeout(timer); resolve(g); }, fail: () => { clearTimeout(timer); fallback(); } });
        try { w.postMessage({ ...req, id } as GameRequest); } catch { pending.delete(id); clearTimeout(timer); fallback(); }
    });
}

/** A new puzzle, made in a background worker when the browser has one. The same seed and level always give the same puzzle. */
export const newGameAsync = (seed: string, level: Level, kind: Kind, limit: number) =>
    ask({ op: 'new', seed, level, kind, limit }, () => newGame(seed, level, kind, limit)).then((g) => g ?? newGame(seed, level, kind, limit));

/** Rebuilds a saved game (which regenerates its puzzle from the seed), also off the main thread. */
export const restoreAsync = (raw: string | null): Promise<Game | null> =>
    raw ? ask({ op: 'restore', raw }, () => restore(raw)) : Promise.resolve(null);
