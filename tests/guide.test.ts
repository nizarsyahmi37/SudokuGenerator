import { describe, expect, it } from 'vitest';
import { TECHNIQUES, TECHNIQUE_BY_SLUG, type DiagramCell } from '../lib/guide';
import { TECHNIQUE_NAMES } from '../lib/logic';

const sees = (a: DiagramCell, b: DiagramCell) => !(a.r === b.r && a.c === b.c) && (a.r === b.r || a.c === b.c || (Math.floor((a.r - 1) / 3) === Math.floor((b.r - 1) / 3) && Math.floor((a.c - 1) / 3) === Math.floor((b.c - 1) / 3)));
const role = (slug: string, r: DiagramCell['role']) => TECHNIQUE_BY_SLUG[slug as keyof typeof TECHNIQUE_BY_SLUG].diagram.cells.filter((c) => c.role === r);
const at = (slug: string, r: number, c: number) => TECHNIQUE_BY_SLUG[slug as keyof typeof TECHNIQUE_BY_SLUG].diagram.cells.find((x) => x.r === r && x.c === c)!;

describe('technique guide', () => {
    it('has a page for every technique the solver and hints use, plus trial and error', () => {
        const slugs = TECHNIQUES.map((t) => t.slug);
        for (const k of Object.keys(TECHNIQUE_NAMES)) expect(slugs).toContain(k);
        expect(slugs).toContain('trial-and-error');
        expect(new Set(slugs).size).toBe(slugs.length);
        for (const t of TECHNIQUES) {
            expect(t.body.join(' ').length, t.slug).toBeGreaterThan(300);
            expect(t.spot.length, t.slug).toBeGreaterThanOrEqual(3);
            expect(t.mistakes.length, t.slug).toBeGreaterThanOrEqual(2);
            expect(t.diagram.alt.length, t.slug).toBeGreaterThan(60);
        }
    });

    it('draws every diagram on the board without overlaps', () => {
        for (const t of TECHNIQUES) {
            const seen = new Set<string>();
            for (const c of t.diagram.cells) {
                expect(c.r >= 1 && c.r <= 9 && c.c >= 1 && c.c <= 9, `${t.slug} ${c.r},${c.c}`).toBe(true);
                const k = `${c.r},${c.c}`;
                expect(seen.has(k), `${t.slug} repeats ${k}`).toBe(false);
                seen.add(k);
            }
        }
    });

    it('naked single: the digits the cell sees leave exactly the answer', () => {
        const target = role('naked-single', 'target')[0];
        const seenDigits = role('naked-single', 'given').filter((g) => sees(g, target)).map((g) => g.text);
        expect(new Set(seenDigits).size).toBe(8);
        const missing = '123456789'.split('').filter((d) => !seenDigits.includes(d));
        expect(missing).toEqual([target.text]);
    });

    it('hidden single: every other cell of the box is blocked and the target is open', () => {
        const target = role('hidden-single', 'target')[0];
        const box = (r: number, c: number) => r <= 3 && c <= 3;
        expect(box(target.r, target.c)).toBe(true);
        const blocked = new Set(role('hidden-single', 'cut').map((c) => `${c.r},${c.c}`));
        for (let r = 1; r <= 3; r++) for (let c = 1; c <= 3; c++) if (!(r === target.r && c === target.c)) expect(blocked.has(`${r},${c}`), `${r},${c}`).toBe(true);
        // Each blocked cell shares a row or column with one of the 7s on the board.
        for (const k of blocked) { const [r, c] = k.split(',').map(Number); expect(role('hidden-single', 'given').some((g) => g.r === r || g.c === c), k).toBe(true); }
        const sevens = role('hidden-single', 'given');
        expect(sevens.some((g) => g.r === target.r || g.c === target.c)).toBe(false);
    });

    it('X-Wing and Swordfish: the pattern sits in the right rows and columns, and cuts fall in those columns only', () => {
        const xw = role('x-wing', 'pattern');
        expect(new Set(xw.map((c) => c.r)).size).toBe(2);
        const xwCols = new Set(xw.map((c) => c.c));
        expect(xwCols.size).toBe(2);
        for (const c of role('x-wing', 'cut')) { expect(xwCols.has(c.c)).toBe(true); expect(xw.some((p) => p.r === c.r)).toBe(false); }
        const sf = role('swordfish', 'pattern');
        const rows = new Set(sf.map((c) => c.r)), cols = new Set(sf.map((c) => c.c));
        expect(rows.size).toBe(3); expect(cols.size).toBe(3);
        for (const c of role('swordfish', 'cut')) { expect(cols.has(c.c)).toBe(true); expect(rows.has(c.r)).toBe(false); }
    });

    it('XY-Wing and XYZ-Wing: the wings see the pivot, and each cut sees every pattern cell', () => {
        for (const slug of ['xy-wing', 'xyz-wing']) {
            const pat = role(slug, 'pattern');
            const pivot = pat.find((c) => c.text!.replace(/\s/g, '').length === (slug === 'xy-wing' ? 2 : 3))!;
            const wings = pat.filter((c) => c !== pivot);
            expect(wings).toHaveLength(2);
            for (const w of wings) expect(sees(pivot, w), `${slug} wing sees pivot`).toBe(true);
            for (const cut of role(slug, 'cut')) for (const w of slug === 'xy-wing' ? wings : pat) expect(sees(cut, w), `${slug} cut ${cut.r},${cut.c}`).toBe(true);
            // The wings share their non-pivot digit (Z).
            const [a, b] = wings.map((w) => w.text!.split('').filter((d) => d.trim()));
            expect(a.filter((d) => b.includes(d)).length).toBeGreaterThanOrEqual(1);
        }
        expect(at('xy-wing', 5, 5).text).toBe('12');
    });

    it('pairs and triples: the highlighted cells are in one unit and the cuts are in the same unit', () => {
        for (const slug of ['naked-pair', 'naked-triple']) {
            const pat = role(slug, 'pattern');
            const row = pat[0].r;
            expect(pat.every((c) => c.r === row)).toBe(true);
            for (const c of role(slug, 'cut')) expect(c.r).toBe(row);
        }
        // The union of a naked triple's candidates is exactly three digits.
        const union = new Set(role('naked-triple', 'pattern').flatMap((c) => c.text!.split('')));
        expect(union.size).toBe(3);
    });
});
