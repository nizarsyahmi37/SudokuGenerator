import type { Metadata } from 'next';
import Link from 'next/link';
import ArticlePage from '../../components/ArticlePage';
import { LEVELS, LEVEL_NAMES, LEVEL_TECHNIQUES } from '../../lib/sudoku';
import { BASE_URL, SITE } from '../../lib/site';

const TITLE = 'How to play sudoku';
const DESCRIPTION = 'The rules of sudoku, how to read the board, a simple way to start, how to use pencil notes, and what each of the ten difficulty levels asks of you.';
export const metadata: Metadata = { title: `${TITLE} · ${SITE.name}`, description: DESCRIPTION, alternates: { canonical: '/how-to-play' } };

export default function HowToPlayPage() {
    return (
        <ArticlePage
            title={TITLE}
            lead="Sudoku needs no arithmetic and no guessing, only patience and logic. This guide covers the rules, a method for getting started, and how this site's ten levels are built."
            crumbs={[{ href: '/how-to-play', label: 'How to play' }]}
            jsonLd={{ '@context': 'https://schema.org', '@type': 'Article', headline: TITLE, description: DESCRIPTION, mainEntityOfPage: `${BASE_URL}/how-to-play`, inLanguage: 'en' }}
        >
            <h2>The rules</h2>
            <p>
                A sudoku board is a grid of 81 cells arranged in nine rows, nine columns and nine 3 × 3 boxes. Some cells already hold a digit from 1 to 9. These are the clues, and they never change.
                Your task is to fill every other cell so that:
            </p>
            <ul>
                <li>each <strong>row</strong> contains the digits 1 to 9 exactly once,</li>
                <li>each <strong>column</strong> contains the digits 1 to 9 exactly once, and</li>
                <li>each <strong>3 × 3 box</strong> contains the digits 1 to 9 exactly once.</li>
            </ul>
            <p>
                That is the whole rule set. The digits are only labels, so you could use nine letters or nine colours and the puzzle would be the same.
                Every puzzle here has exactly one solution, which means you never need to guess: there is always a next step that logic can justify.
            </p>

            <h2>Reading the board</h2>
            <p>
                Each cell &quot;sees&quot; twenty others: the eight other cells in its row, the eight others in its column and the four remaining cells of its box (the box shares some cells with the row and column).
                A digit that already appears among those twenty cells cannot go in the cell. Almost every sudoku technique is a clever way of counting what a cell, or a digit, can still do.
            </p>
            <p>
                In this game, a cell is named by its row and column, for example <em>r3c7</em> for row 3, column 7. Hints use that name, and the board announces it to screen readers as &quot;Row 3, column 7&quot;.
            </p>

            <h2>A simple way to start</h2>
            <ol>
                <li><strong>Scan for the digit that appears most.</strong> A digit that is already placed seven or eight times leaves very few spots for the rest. Look at each box that lacks it and see where it can still go. This finds <Link href="/techniques/hidden-single">hidden singles</Link>.</li>
                <li><strong>Look for crowded cells.</strong> A cell whose row, column and box already hold eight different digits can only be the ninth. That is a <Link href="/techniques/naked-single">naked single</Link>.</li>
                <li><strong>Repeat.</strong> Each digit you place gives other cells more neighbours, so the first two steps feed each other. Easy puzzles can be finished with nothing else.</li>
                <li><strong>When you get stuck, write candidates.</strong> Turn on pencil notes and write the possible digits in every empty cell. Many patterns, such as pairs and X-Wings, only show up in notes.</li>
                <li><strong>Learn one new technique at a time.</strong> The <Link href="/techniques">techniques guide</Link> explains each one with a picture, in the order the levels need them.</li>
            </ol>

            <h2>Using this game</h2>
            <h3>Entering numbers and notes</h3>
            <p>
                Select a cell and type 1 to 9, or use the number pad. The small number on each pad key shows how many of that digit are still to place, and the key switches off when all nine are on the board.
                Press <kbd>N</kbd> to switch to pencil notes, which add small candidate digits to a cell instead of a final answer. By default the game removes a note automatically when you place that digit in its row, column or box, and
                <strong> Fill notes</strong> (<kbd>F</kbd>) writes every possible candidate into all empty cells at once.
            </p>
            <h3>Checking, hints and undo</h3>
            <p>
                <strong>Check</strong> tells you whether anything on the board is wrong or in conflict. <strong>Hint</strong> (<kbd>H</kbd>) finds the next logical step, names the technique, highlights the cells involved and explains in words why the move is right.
                If one of your digits is wrong, the hint points it out instead of building on it. Undo and redo (<kbd>Ctrl</kbd>+<kbd>Z</kbd>, <kbd>Ctrl</kbd>+<kbd>Y</kbd>) cover moves and notes.
            </p>
            <h3>Timer, pause and the mistake limit</h3>
            <p>
                The clock starts the first time you touch the board, not when the page loads. Pause (<kbd>P</kbd>) hides the board and stops the clock, and a hidden browser tab pauses automatically.
                If you want a stricter game, choose a mistake limit of 3 or 5 wrong digits before starting a new game.
            </p>
            <h3>Daily puzzle, saving and sharing</h3>
            <p>
                The <strong>daily puzzle</strong> is the same for everybody on a given day and gets harder through the week. Your game is saved in your browser, so a refresh puts you back where you were.
                <strong> Share puzzle</strong> makes a link that opens exactly the same puzzle for a friend. In the statistics panel you can see your best and average times and your daily streak, and you can save your progress to a file and open it on another device.
            </p>

            <h2>The ten levels</h2>
            <p>
                Levels here are graded by what a human solver needs, not by how few clues are given. A built-in solver works through each puzzle the way a person would and scores the hardest technique it must use.
                A level 1 puzzle can be finished with naked singles alone; level 10 needs long chains of trial and error. If a puzzle comes out a little easier than the level you asked for, the game tells you so and counts it as the level it really is.
            </p>
            <table>
                <caption className="sr-only">The ten levels and what they need</caption>
                <thead><tr><th scope="col">Level</th><th scope="col">Name</th><th scope="col">What you need</th></tr></thead>
                <tbody>
                    {LEVELS.map((l) => <tr key={l}><th scope="row">{l}</th><td>{LEVEL_NAMES[l]}</td><td>{LEVEL_TECHNIQUES[l]}</td></tr>)}
                </tbody>
            </table>

            <h2>Tips from experienced solvers</h2>
            <ul>
                <li>Work on the most filled areas first. They give the most information per minute.</li>
                <li>Go one digit at a time rather than one cell at a time when you scan; it is faster and less error-prone.</li>
                <li>Rows and columns hide singles as often as boxes do. Check all three kinds of unit.</li>
                <li>If a puzzle seems impossible, suspect a mistake. Use Check or Undo to look for a wrong digit before hunting for exotic patterns.</li>
                <li>Do not guess. If you find yourself wanting to, you have probably skipped an easier technique; try writing out notes.</li>
            </ul>

            <h2>Keyboard and screen reader use</h2>
            <p>
                The whole game can be played from the keyboard: arrow keys move between cells, <kbd>Home</kbd> and <kbd>End</kbd> jump along a row, and <kbd>?</kbd> shows every shortcut.
                The board is announced cell by cell, with clues, notes and conflicts described in words. Read more in the <Link href="/accessibility">accessibility statement</Link>.
            </p>

            <h2>Next steps</h2>
            <p>
                Ready for more? Learn the patterns in the <Link href="/techniques">solving techniques guide</Link>, or turn puzzles into a printable booklet with the <Link href="/book-guide">puzzle book guide</Link>.
            </p>
        </ArticlePage>
    );
}
