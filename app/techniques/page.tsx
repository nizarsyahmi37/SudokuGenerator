import type { Metadata } from 'next';
import Link from 'next/link';
import ArticlePage from '../../components/ArticlePage';
import { TECHNIQUES } from '../../lib/guide';
import { BASE_URL, SITE } from '../../lib/site';

const TITLE = 'Sudoku solving techniques';
const DESCRIPTION = 'Every technique used in this game, from naked and hidden singles to X-Wing, XY-Wing and Swordfish, each explained step by step with a diagram.';
export const metadata: Metadata = { title: `${TITLE} · ${SITE.name}`, description: DESCRIPTION, alternates: { canonical: '/techniques' } };

export default function TechniquesPage() {
    return (
        <ArticlePage
            title={TITLE}
            lead="Sudoku techniques are ways of proving that a digit cannot go somewhere. Learn them in order and each level opens up. Every technique below has its own page with a picture, how to spot it and common mistakes."
            crumbs={[{ href: '/techniques', label: 'Techniques' }]}
            jsonLd={{ '@context': 'https://schema.org', '@type': 'ItemList', name: TITLE, itemListElement: TECHNIQUES.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, url: `${BASE_URL}/techniques/${t.slug}` })) }}
        >
            <h2>How the techniques fit together</h2>
            <p>
                There are two kinds of progress in sudoku: <strong>placing</strong> a digit, and <strong>eliminating</strong> a candidate, which means proving that a digit cannot go in a cell.
                The first two techniques place digits directly. Most of the others eliminate candidates until a placement becomes possible.
            </p>
            <p>
                This game grades each puzzle by the hardest technique a solver must use. The list below follows that order, which is also a good order for learning.
                If you are new, read <Link href="/how-to-play">how to play</Link> first, and keep pencil notes switched on: nearly every technique here works on candidates.
            </p>

            <h2>All techniques</h2>
            <ul className="tech-cards">
                {TECHNIQUES.map((t) => (
                    <li key={t.slug}><Link href={`/techniques/${t.slug}`}><strong>{t.name}</strong><span>{t.level}. {t.summary}</span></Link></li>
                ))}
            </ul>

            <h2>Which level needs what</h2>
            <p>
                Levels 1 and 2 are naked and hidden singles only. Level 4 adds locked candidates, level 5 pairs, and level 6 triples and X-Wing.
                Level 7 brings XY-Wing and Swordfish, and levels 8 to 10 add XYZ-Wing and then trial and error of growing length.
                The full table is on the <Link href="/how-to-play">how to play</Link> page.
            </p>

            <h2>Using hints to learn</h2>
            <p>
                The in-game hint names the technique it found, highlights the cells and says why the move works. A good way to learn is to play a level or two above your comfort zone, press Hint when you are stuck,
                and then read the matching page here to see the idea from the beginning.
            </p>
        </ArticlePage>
    );
}
