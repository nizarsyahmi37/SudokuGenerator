/// <reference lib="webworker" />
import { newGame, restore, type Game, type Kind } from './game';
import type { Level } from './sudoku';

export type GameRequest =
    | { id: number; op: 'new'; seed: string; level: Level; kind: Kind; limit: number }
    | { id: number; op: 'restore'; raw: string };
export type GameReply = { id: number; game: Game | null } | { id: number; error: string };

/** Makes puzzles off the main thread: a level 10 puzzle can take over a second, which would freeze the page. */
self.onmessage = (e: MessageEvent<GameRequest>) => {
    const r = e.data;
    const post = (m: GameReply) => (self as unknown as DedicatedWorkerGlobalScope).postMessage(m);
    try {
        post({ id: r.id, game: r.op === 'new' ? newGame(r.seed, r.level, r.kind, r.limit) : restore(r.raw) });
    } catch (err) {
        post({ id: r.id, error: err instanceof Error ? err.message : String(err) });
    }
};
