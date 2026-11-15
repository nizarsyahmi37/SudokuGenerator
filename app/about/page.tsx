import type { Metadata } from 'next';
import Link from 'next/link';
import ArticlePage from '../../components/ArticlePage';
import { ADS_ENABLED, BASE_URL, SITE } from '../../lib/site';

const TITLE = `About ${SITE.name}`;
const DESCRIPTION = 'What this sudoku site is, how its puzzles are made and graded, who runs it and how to get in touch.';
export const metadata: Metadata = { title: `${TITLE} · ${SITE.name}`, description: DESCRIPTION, alternates: { canonical: '/about' } };

export default function AboutPage() {
    const who = SITE.operator || 'the site operator';
    return (
        <ArticlePage
            title={TITLE}
            lead="A free sudoku game and puzzle book maker that runs entirely in your browser, with ten levels graded by the technique they need."
            crumbs={[{ href: '/about', label: 'About' }]}
            jsonLd={{ '@context': 'https://schema.org', '@type': 'AboutPage', name: TITLE, url: `${BASE_URL}/about`, inLanguage: 'en' }}
        >
            <h2>What this site is</h2>
            <p>
                {SITE.name} is a place to play sudoku and to make your own puzzle books. You can play at ten difficulty levels, ask for hints that explain the reasoning behind the next move,
                keep notes, undo mistakes, solve a daily puzzle and track your times. If you prefer paper, you can turn puzzles into a printable or digital book with a cover, an answer key and a copyright page,
                ready for a home printer or for a print-on-demand service.
            </p>

            <h2>How the puzzles are made</h2>
            <p>
                Every puzzle starts as a complete, valid grid. Clues are then removed one at a time. After each removal a solver checks that the puzzle still has <strong>exactly one solution</strong>, so you never need to guess.
            </p>
            <p>
                Difficulty is not decided by how many clues are left. A second solver, built to work the way a person does, applies the techniques described in the <Link href="/techniques">techniques guide</Link> in order from easiest to hardest and records the hardest one it needed.
                That gives each puzzle a level from 1 to 10. If a puzzle turns out easier than the level requested, the game says so and counts it as the level it really is.
            </p>
            <p>
                Puzzles are seeded. The same seed and level always produce the same puzzle, which is how share links, the daily puzzle and repeatable books work. The code under each board is that seed.
            </p>

            <h2>Made to be used by everyone</h2>
            <p>
                We aim to meet WCAG 2.2 level AA. The board works with a keyboard and a screen reader, every theme is checked for text contrast in light and dark mode, animation can be switched off and respects the device&apos;s reduced motion setting,
                and books can be made in large print. Read the <Link href="/accessibility">accessibility statement</Link> for what has been tested and what has not.
            </p>

            <h2>Your data</h2>
            <p>
                There are no accounts. Your game, notes, statistics and settings stay in your browser, and the books and files you make are created on your device. {ADS_ENABLED ? 'Ads are shown only if you agree to them.' : 'No advertising is shown at the moment.'}
                The <Link href="/privacy">privacy policy</Link> lists exactly what is stored and why.
            </p>

            <h2>Who runs it</h2>
            <p>
                {SITE.name} is run by {who}.
                {SITE.contactEmail
                    ? <> Questions, bug reports and accessibility problems are welcome at <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.</>
                    : <> Contact details are given wherever this site is offered to you.</>}
                {' '}The source code is open and released under the MIT licence at <a href="https://github.com/nizarsyahmi37/SudokuGenerator">github.com/nizarsyahmi37/SudokuGenerator</a>, where you can also report problems or suggest ideas.
            </p>

            <h2>Credits</h2>
            <p>
                Interface type is set in Orbitron and Rajdhani. Puzzle books are set in Inter and Source Serif 4, with Noto Sans for Arabic, Hebrew, Devanagari and Thai, all used under the SIL Open Font License.
                The 3D backgrounds use Three.js and the particle effects use Phaser. PDFs are made with PDFKit. Thanks to everyone who builds and maintains these projects.
            </p>

            <h2>Learn more</h2>
            <ul>
                <li><Link href="/how-to-play">How to play sudoku</Link></li>
                <li><Link href="/techniques">Solving techniques</Link></li>
                <li><Link href="/book-guide">How to make a sudoku puzzle book</Link></li>
            </ul>
        </ArticlePage>
    );
}
