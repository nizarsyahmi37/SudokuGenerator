import type { Technique } from './logic';

/** One highlighted cell in a diagram. Rows and columns count from 1. */
export interface DiagramCell {
    r: number;
    c: number;
    /** given: a digit already on the board. pattern: a cell the technique relies on. target: the cell that gets solved.
     *  cut: a cell that loses a candidate. */
    role: 'given' | 'pattern' | 'target' | 'cut';
    text?: string;
}

export interface TechniquePage {
    slug: Technique | 'trial-and-error';
    name: string;
    /** The level where a puzzle first needs it. */
    level: string;
    summary: string;
    body: string[];
    spot: string[];
    diagram: { cells: DiagramCell[]; caption: string; alt: string };
    mistakes: string[];
}

const g = (r: number, c: number, text: string): DiagramCell => ({ r, c, role: 'given', text });
const p = (r: number, c: number, text?: string): DiagramCell => ({ r, c, role: 'pattern', text });
const t = (r: number, c: number, text: string): DiagramCell => ({ r, c, role: 'target', text });
const x = (r: number, c: number): DiagramCell => ({ r, c, role: 'cut', text: '×' });

export const TECHNIQUES: TechniquePage[] = [
    {
        slug: 'naked-single', name: 'Naked single', level: 'Levels 1 and up',
        summary: 'A cell where eight of the nine digits are already ruled out, so only one can go there.',
        body: [
            'Every cell sees twenty other cells: the rest of its row, its column and its 3 × 3 box. Any digit that already sits in one of those twenty cells cannot go in this one. When eight different digits are visible among them, the ninth is forced. That is a naked single, and it is the first technique every solver learns.',
            'It is called naked because the answer is not hiding among other candidates. Once you pencil in the possibilities for a cell, a naked single is simply a cell with one number in its notes. Placing it usually creates new naked singles in the cells around it, which is why easy puzzles unravel like a zip.',
        ],
        spot: [
            'Pick a cell with many neighbours already filled in, often near the centre of a nearly complete box.',
            'List the digits you can see in its row, column and box.',
            'If exactly one of 1 to 9 is missing from that list, write it in.',
        ],
        diagram: {
            cells: [g(5, 1, '1'), g(5, 2, '2'), g(1, 5, '3'), g(9, 5, '5'), g(4, 4, '6'), g(4, 6, '7'), g(6, 4, '8'), g(6, 6, '9'), t(5, 5, '4')],
            caption: 'The cell in the middle sees 1, 2, 3, 5, 6, 7, 8 and 9. Only 4 is left.',
            alt: 'A sudoku grid. The centre cell is highlighted. Its row contains 1 and 2, its column contains 3 and 5, and its box contains 6, 7, 8 and 9, so the centre cell must be 4.',
        },
        mistakes: ['Overlooking a digit in the far end of the row or column. Check all three units, not just the box.', 'Counting a digit you wrote in pencil. Only placed digits rule others out.'],
    },
    {
        slug: 'hidden-single', name: 'Hidden single', level: 'Levels 2 and up',
        summary: 'A digit that has only one possible cell left in a row, column or box.',
        body: [
            'Instead of asking which digits fit in a cell, ask where a digit fits in a unit. Every row, column and box must contain each digit once, so if a digit has only one cell left where it is allowed, it has to go there, even if that cell still has other candidates in its notes.',
            'The cell is hidden because its other candidates camouflage the answer. A good habit is to take one digit at a time and scan a box: shade every cell that already shares a row or column with that digit elsewhere on the board. If one cell is left standing, you have found it.',
        ],
        spot: [
            'Choose a digit that appears many times on the board; the more copies, the more cells they block.',
            'Look at one box (or row, or column) that does not contain it yet.',
            'Cross out every cell in that unit that is filled, or that shares a row or column with a copy of the digit.',
            'If one empty cell remains, the digit belongs there.',
        ],
        diagram: {
            cells: [g(2, 5, '7'), g(8, 1, '7'), g(6, 3, '7'), g(3, 9, '7'), x(1, 1), x(2, 1), x(3, 1), x(2, 2), x(2, 3), x(1, 3), x(3, 3), x(3, 2), t(1, 2, '7')],
            caption: 'In the top-left box, the 7s elsewhere block row 2, column 1, column 3 and row 3. Only the top middle cell can hold a 7.',
            alt: 'The top-left box of a sudoku grid. Sevens elsewhere on the board rule out every cell of the box except the top middle one, which is highlighted as the place for the 7.',
        },
        mistakes: ['Forgetting that a filled cell also blocks the digit for that cell, not only the row and column.', 'Stopping at boxes. Rows and columns hide singles just as often.'],
    },
    {
        slug: 'locked-candidates', name: 'Locked candidates', level: 'Levels 4 and up',
        summary: 'When a digit in a box is confined to one row or column, it can be removed from the rest of that line.',
        body: [
            'Suppose that inside one box, a digit can only go in cells that all lie in the same row. The box needs that digit somewhere, and every possible place is in that row, so the digit is guaranteed to land there. That means no other cell of that row, outside the box, can hold the digit. This is called pointing: the candidates point along the row or column.',
            'It also works in reverse, which is called claiming. If in a row a digit can only go inside one box, then the digit has to be in that box, and every other cell of the box can lose it as a candidate. Neither version places a digit by itself, but the removed candidates usually unlock singles.',
        ],
        spot: [
            'Take one digit and look at where it can still go in a single box.',
            'If all the remaining spots share a row or a column, mark them.',
            'Remove that digit from every other cell in that row or column.',
            'Then try the reverse: a digit confined to one box within a row or column can be removed from the rest of the box.',
        ],
        diagram: {
            cells: [p(1, 1, '5'), p(1, 2, '5'), p(1, 3, '5'), x(1, 4), x(1, 5), x(1, 6), x(1, 7), x(1, 8), x(1, 9)],
            caption: 'In the top-left box the 5 can only go in the top row. So the 5 of the top row is in that box, and the other six cells of the row lose 5.',
            alt: 'The top row of a sudoku grid. The first three cells, which are the top of the top-left box, are the only places for a 5 in that box. The other six cells of the row are marked as losing 5.',
        },
        mistakes: ['Applying it when the candidates are not all on one line. Check every remaining cell of the box.', 'Removing the digit inside the box as well. Only the cells outside the box (or outside the line, when claiming) are affected.'],
    },
    {
        slug: 'naked-pair', name: 'Naked pair', level: 'Levels 5 and up',
        summary: 'Two cells in a unit that share the same two candidates lock those digits in, so nobody else in the unit can use them.',
        body: [
            'If two cells in the same row, column or box each have exactly the same two candidates, say 2 and 6, then those two cells will hold 2 and 6 between them, in one order or the other. We do not know which is which, but we know the unit\'s 2 and 6 are used up. Every other cell in that unit can therefore drop 2 and 6 from its notes.',
            'Naked pairs show up quickly once you keep complete pencil notes. They are the first technique where thinking about what a pair of cells does together replaces thinking about one cell at a time.',
        ],
        spot: [
            'Fill in candidates for every empty cell in a unit.',
            'Look for two cells whose notes are the same two digits and nothing else.',
            'Remove those two digits from all other cells in the unit.',
        ],
        diagram: {
            cells: [p(4, 2, '26'), p(4, 7, '26'), x(4, 1), x(4, 4), x(4, 5), x(4, 9)],
            caption: 'Two cells in row 4 both hold only 2 and 6. The other empty cells of the row can no longer be 2 or 6.',
            alt: 'Row 4 of a sudoku grid. Two cells each have only the candidates 2 and 6. Four other empty cells in the row are marked as losing 2 and 6.',
        },
        mistakes: ['Using two cells that have three candidates between them. A naked pair needs the same two digits in both cells.', 'Removing the digits from the pair itself.'],
    },
    {
        slug: 'hidden-pair', name: 'Hidden pair', level: 'Levels 5 and up',
        summary: 'Two digits that fit in only two cells of a unit claim those cells, so the cells can drop every other candidate.',
        body: [
            'A hidden pair is the mirror image of a naked pair. Look at two digits, say 3 and 8, within one unit. If they can both only go in the same two cells, then those two cells must hold 3 and 8, whatever else their notes say. Every other candidate in those two cells can be struck out.',
            'The pair is hidden because the cells look untidy, with four or five candidates each. Counting how often each digit occurs in the unit is what reveals it.',
        ],
        spot: [
            'In a unit, write down for each digit which cells it can still go in.',
            'Find two digits that share exactly the same two cells.',
            'Clear all other candidates from those two cells.',
        ],
        diagram: {
            cells: [p(4, 4, '2 3 5 8'), p(6, 6, '3 7 8')],
            caption: 'In the middle box, 3 and 8 fit only in these two cells. They must hold 3 and 8, so the 2, 5 and 7 in their notes can be erased.',
            alt: 'The middle box of a sudoku grid. The digits 3 and 8 can only go in the top-left and bottom-right cells of the box, which are highlighted. Their other candidates, 2, 5 and 7, are removed.',
        },
        mistakes: ['Forgetting to check that the two digits really appear nowhere else in the unit.', 'Removing 3 and 8 instead of the other candidates.'],
    },
    {
        slug: 'naked-triple', name: 'Naked triple', level: 'Levels 6 and up',
        summary: 'Three cells in a unit whose candidates all come from the same three digits.',
        body: [
            'The idea of a naked pair stretches to three cells. If three cells in a unit between them contain only three different digits, those three cells will use up those three digits. Every other cell in the unit can drop all three.',
            'The cells do not each need all three digits. {1, 4}, {4, 9} and {1, 9} is a perfectly good triple, as is {1, 4, 9}, {1, 4} and {4, 9}. What matters is that the union of their candidates has exactly three digits.',
        ],
        spot: [
            'Look in a unit for up to three cells with only two or three candidates each.',
            'Check that, taken together, their candidates are only three digits.',
            'Remove those three digits from the rest of the unit.',
        ],
        diagram: {
            cells: [p(2, 1, '14'), p(2, 3, '49'), p(2, 8, '19'), x(2, 2), x(2, 5), x(2, 6)],
            caption: 'Three cells in row 2 share only the digits 1, 4 and 9. The other empty cells of the row lose all three.',
            alt: 'Row 2 of a sudoku grid. Three cells hold the candidates 1 and 4, 4 and 9, and 1 and 9. Three other empty cells in the row are marked as losing 1, 4 and 9.',
        },
        mistakes: ['Counting cells that carry a fourth digit. If the union has four digits it is not a triple.', 'Mixing up cells from different units.'],
    },
    {
        slug: 'hidden-triple', name: 'Hidden triple', level: 'Levels 6 and up',
        summary: 'Three digits that fit in only three cells of a unit, which then drop everything else.',
        body: [
            'Hidden triples are the hardest of the set-based techniques to see by eye. Three digits in one unit that can only go in the same three cells must occupy those cells. Any other candidate in those cells can be removed.',
            'The practical way to find them is to tabulate positions. For each digit, note the cells in the unit where it is still possible. When three digits\' lists fit inside the same three cells, you have a hidden triple.',
        ],
        spot: [
            'In a unit, list for each digit the cells where it can still go.',
            'Look for three digits whose cells together make up exactly three cells.',
            'Strike out every other candidate from those three cells.',
        ],
        diagram: {
            cells: [p(7, 1, '2 5 9'), p(7, 4, '5 6 7'), p(7, 8, '1 6 9')],
            caption: 'In row 7, the digits 5, 6 and 9 fit only in these three cells. They must hold 5, 6 and 9, so the 1, 2 and 7 in their notes can be erased.',
            alt: 'Row 7 of a sudoku grid. The digits 5, 6 and 9 can only go in three highlighted cells. The other candidates in those cells, 1, 2 and 7, are removed.',
        },
        mistakes: ['Looking only at cell notes and not at where each digit can go.', 'Stopping when a digit appears in a fourth cell. Then the triple does not hold.'],
    },
    {
        slug: 'x-wing', name: 'X-Wing', level: 'Levels 6 and up',
        summary: 'A digit that sits in the same two columns in two different rows removes itself from the rest of those columns.',
        body: [
            'Pick a digit. If in one row it can go in only two cells, and in another row it can go in only the same two columns, then the four cells form a rectangle. The digit has to be on one diagonal of the rectangle or the other. Either way, both of those columns get their digit from these two rows, so the digit can be removed from every other cell in those two columns.',
            'The same works with rows and columns swapped. X-Wing is the first technique that works with the shape of the board instead of the contents of one unit, and it gets its name from the cross formed by the two possible diagonals.',
        ],
        spot: [
            'Choose a digit and look for a row where it has exactly two candidate cells.',
            'Find another row where it has candidates in exactly the same two columns.',
            'Remove the digit from every other cell in those two columns.',
        ],
        diagram: {
            cells: [p(2, 3, '5'), p(2, 8, '5'), p(7, 3, '5'), p(7, 8, '5'), x(4, 3), x(5, 8), x(9, 3), x(1, 8)],
            caption: 'The 5 in rows 2 and 7 can only be in columns 3 and 8. It will use up both columns, so every other cell of those columns loses 5.',
            alt: 'A sudoku grid with four highlighted cells forming a rectangle at rows 2 and 7 and columns 3 and 8, all candidates for 5. Other cells in columns 3 and 8 are marked as losing 5.',
        },
        mistakes: ['Using rows where the digit has three possible cells. It must be exactly two in each row.', 'Removing the digit from the four corners themselves.'],
    },
    {
        slug: 'xy-wing', name: 'XY-Wing', level: 'Levels 7 and up',
        summary: 'Three cells with two candidates each, linked in a chain, that rule a digit out of any cell that sees the two ends.',
        body: [
            'An XY-Wing uses a pivot cell with candidates {1, 2} and two wing cells. One wing, which sees the pivot, has {1, 3}. The other, which also sees the pivot, has {2, 3}. If the pivot is 1, the first wing cannot be 1, so it is 3. If the pivot is 2, the second wing cannot be 2, so it is 3. In either case one of the wings is 3.',
            'So any cell that can see both wings cannot be 3. That is the elimination. The letters are just names for the shared structure: the pivot holds X and Y, one wing X and Z, the other Y and Z, and Z is removed.',
        ],
        spot: [
            'Find a cell with exactly two candidates; call them X and Y.',
            'Find two cells it sees: one with X and a new digit Z, one with Y and the same Z.',
            'Any cell that sees both wings cannot hold Z.',
        ],
        diagram: {
            cells: [p(5, 5, '12'), p(5, 1, '13'), p(2, 5, '23'), x(2, 1)],
            caption: 'The pivot in the middle is {1, 2}. Its wings are {1, 3} and {2, 3}. The cell that sees both wings cannot be 3.',
            alt: 'A sudoku grid. A pivot cell in the centre has candidates 1 and 2. A wing in its row has 1 and 3, a wing in its column has 2 and 3. The cell in the wings\' shared row and column, at row 2 column 1, loses the candidate 3.',
        },
        mistakes: ['Using a wing that does not see the pivot.', 'Removing a digit from a cell that sees only one of the wings.'],
    },
    {
        slug: 'swordfish', name: 'Swordfish', level: 'Levels 7 and up',
        summary: 'An X-Wing stretched over three rows and three columns.',
        body: [
            'Swordfish extends X-Wing. If a digit is limited, in each of three rows, to cells that all lie within the same three columns, then those three rows will use up the digit in those three columns. Every other cell in those columns can lose it.',
            'Each row may have two or three candidates; the pattern need not form a neat 3 × 3 square. The only rule is that all the cells in the three rows fall inside three columns. As with X-Wing, the pattern works equally well with the roles of rows and columns exchanged.',
        ],
        spot: [
            'Choose a digit and mark every row where it has two or three candidate cells.',
            'Find three such rows whose candidates fall within just three columns.',
            'Remove the digit from every other cell in those three columns.',
        ],
        diagram: {
            cells: [p(1, 2, '4'), p(1, 5, '4'), p(5, 2, '4'), p(5, 9, '4'), p(8, 5, '4'), p(8, 9, '4'), x(3, 2), x(6, 5), x(4, 9)],
            caption: 'The 4 in rows 1, 5 and 8 stays inside columns 2, 5 and 9. Those columns will use their 4s here, so other cells in them lose 4.',
            alt: 'A sudoku grid with six highlighted cells in rows 1, 5 and 8, all inside columns 2, 5 and 9, all candidates for 4. Other cells in those three columns are marked as losing 4.',
        },
        mistakes: ['Choosing rows where the digit also appears outside the three columns.', 'Hunting for a perfect square. Two cells in a row is enough.'],
    },
    {
        slug: 'xyz-wing', name: 'XYZ-Wing', level: 'Levels 8 and up',
        summary: 'Like an XY-Wing, but the pivot holds all three digits, which narrows what the wings can remove.',
        body: [
            'In an XYZ-Wing the pivot has three candidates {1, 2, 3}. One wing, which sees the pivot, has {1, 3}. The other, which also sees the pivot, has {2, 3}. If the pivot is 3, we have a 3 there. If it is 1, the first wing cannot be 1, so it is 3. If it is 2, the second wing is 3. In every case there is a 3 among the three cells.',
            'A cell can only be sure to lose the 3 if it sees all three cells: the pivot and both wings. That makes XYZ-Wing eliminations rarer than XY-Wing ones, but the shape appears often, especially inside a single box.',
        ],
        spot: [
            'Find a cell with exactly three candidates, X, Y and Z.',
            'Find two cells it sees, one with X and Z, the other with Y and Z.',
            'Remove Z from every cell that sees the pivot and both wings.',
        ],
        diagram: {
            cells: [p(2, 2, '123'), p(2, 8, '13'), p(3, 1, '23'), x(2, 1), x(2, 3)],
            caption: 'The pivot is {1, 2, 3}, with wings {1, 3} and {2, 3}. The cells that see all three cannot be 3.',
            alt: 'A sudoku grid. A pivot cell at row 2 column 2 has candidates 1, 2 and 3. A wing in its row has 1 and 3, and a wing in its box has 2 and 3. Two cells in the box that see all three lose the candidate 3.',
        },
        mistakes: ['Removing Z from cells that see only the pivot, or only the wings.', 'Confusing it with XY-Wing: here the pivot has three candidates.'],
    },
    {
        slug: 'trial-and-error', name: 'Trial and error', level: 'Levels 8 to 10',
        summary: 'When no named pattern is left, test a guess in one cell and see whether the board contradicts it.',
        body: [
            'The hardest puzzles in this game need a step that no single named technique covers. The method is called forcing, or trial and error, and it is logical when done carefully: choose a cell with two candidates, assume one of them, and follow the consequences with the techniques you already know. If you reach a contradiction (a cell with no candidates, or a digit with no place), the assumption is wrong and the other candidate is the answer.',
            'It is not guessing. Every puzzle here has one solution, so a wrong assumption always gives itself away. The skill is choosing a cell wisely: one whose two candidates lead to lots of immediate placements.',
            'Level 8 asks for one such step, level 9 for several, and level 10 for long or nested chains. The in-game hint will point out a forced placement and explain the pattern, but it will not hide the work from you.',
        ],
        spot: [
            'Pick a cell with only two candidates, ideally one that shares units with many other nearly solved cells.',
            'Pencil a copy of the board, or note what you place, and assume the first candidate.',
            'Apply singles and pairs. If a contradiction appears, cross the candidate out. If the board remains consistent, return and try the other.',
        ],
        diagram: {
            cells: [p(5, 5, '37'), p(5, 9, '3')],
            caption: 'Assume the centre cell is 3. The cell at the end of its row can only be 3, so it would be left with nothing: a contradiction. The centre cell is 7. Real puzzles show the contradiction a few steps later.',
            alt: 'A sudoku grid. The centre cell has candidates 3 and 7. A cell in the same row can only be 3. Assuming the centre is 3 would leave that cell with no candidate, so the centre cell is 7.',
        },
        mistakes: ['Keeping a guess in ink. Always mark trial placements so they can be undone.', 'Starting with a cell that has four or five candidates, which branches too much.'],
    },
];

export const TECHNIQUE_BY_SLUG = Object.fromEntries(TECHNIQUES.map((x) => [x.slug, x])) as Record<TechniquePage['slug'], TechniquePage>;
