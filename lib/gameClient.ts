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
            if ('error' in e.data) p.fail(new Error(e.data.error)); else p.resolve(e.data.game);
        };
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

function ask(req: Req, local: () => Game | null): Promise<Game | null> {
    const w = getWorker();
    if (!w) return Promise.resolve(local());
    return new Promise<Game | null>((resolve) => {
        const id = nextId++;
        pending.set(id, { resolve, fail: () => resolve(local()) });
        w.postMessage({ ...req, id } as GameRequest);
    });
}

/** A new puzzle, made in a background worker when the browser has one. The same seed and level always give the same puzzle. */
export const newGameAsync = (seed: string, level: Level, kind: Kind, limit: number) =>
    ask({ op: 'new', seed, level, kind, limit }, () => newGame(seed, level, kind, limit)) as Promise<Game>;

/** Rebuilds a saved game (which regenerates its puzzle from the seed), also off the main thread. */
export const restoreAsync = (raw: string | null): Promise<Game | null> =>
    raw ? ask({ op: 'restore', raw }, () => restore(raw)) : Promise.resolve(null);
