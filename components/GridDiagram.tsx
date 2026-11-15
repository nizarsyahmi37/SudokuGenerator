import type { DiagramCell } from '../lib/guide';

const CELL = 30;

/** Splits a cell's text into short lines so up to four candidates stay readable inside a cell. */
function lines(text: string): string[] {
    const tokens = text.includes(' ') ? text.split(' ') : text.length > 1 && /^\d+$/.test(text) ? text.split('') : [text];
    if (tokens.length <= 2) return [tokens.join(' ')];
    const half = Math.ceil(tokens.length / 2);
    return [tokens.slice(0, half).join(' '), tokens.slice(half).join(' ')];
}

/**
 * A sudoku grid that highlights one pattern. It is a picture of an idea, not a full puzzle. The `alt` text describes it in
 * words for screen readers, so nothing is conveyed by colour alone: every highlighted cell also carries text or a mark.
 */
export default function GridDiagram({ cells, alt }: { cells: DiagramCell[]; alt: string }) {
    const size = CELL * 9;
    return (
        <svg className="diagram" viewBox={`0 0 ${size} ${size}`} role="img" aria-label={alt} focusable="false">
            {cells.map((c) => <rect key={`b${c.r}-${c.c}`} className={`d-${c.role}`} x={(c.c - 1) * CELL} y={(c.r - 1) * CELL} width={CELL} height={CELL} />)}
            {Array.from({ length: 10 }, (_, i) => (
                <g key={i}>
                    <line className={i % 3 === 0 ? 'd-line-box' : 'd-line'} x1={i * CELL} y1={0} x2={i * CELL} y2={size} />
                    <line className={i % 3 === 0 ? 'd-line-box' : 'd-line'} x1={0} y1={i * CELL} x2={size} y2={i * CELL} />
                </g>
            ))}
            {cells.map((c) => {
                if (!c.text) return null;
                const ls = lines(c.text);
                const one = ls.length === 1 && c.text.length <= 1;
                const fs = one ? 18 : ls.length === 1 ? 13 : 10;
                const cx = (c.c - 0.5) * CELL, cy = (c.r - 0.5) * CELL;
                return (
                    <text key={`t${c.r}-${c.c}`} className={`d-text d-text-${c.role}`} x={cx} y={cy} fontSize={fs} textAnchor="middle" dominantBaseline="central">
                        {ls.map((l, i) => <tspan key={i} x={cx} dy={i === 0 ? (ls.length === 1 ? 0 : -fs * 0.6) : fs * 1.2}>{l}</tspan>)}
                    </text>
                );
            })}
        </svg>
    );
}
