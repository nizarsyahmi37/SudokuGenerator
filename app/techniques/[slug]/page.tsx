import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArticlePage from '../../../components/ArticlePage';
import GridDiagram from '../../../components/GridDiagram';
import { TECHNIQUES, TECHNIQUE_BY_SLUG } from '../../../lib/guide';
import { BASE_URL, SITE } from '../../../lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => TECHNIQUES.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const t = TECHNIQUE_BY_SLUG[(await params).slug as keyof typeof TECHNIQUE_BY_SLUG];
    if (!t) return {};
    return { title: `${t.name}: how it works · ${SITE.name}`, description: `${t.summary} A step-by-step sudoku technique guide with a diagram.`, alternates: { canonical: `/techniques/${t.slug}` } };
}

export default async function TechniquePage({ params }: { params: Promise<{ slug: string }> }) {
    const slug = (await params).slug as keyof typeof TECHNIQUE_BY_SLUG;
    const t = TECHNIQUE_BY_SLUG[slug];
    if (!t) notFound();
    const i = TECHNIQUES.findIndex((x) => x.slug === slug);
    const prev = TECHNIQUES[i - 1], next = TECHNIQUES[i + 1];
    return (
        <ArticlePage
            title={t.name}
            lead={t.summary}
            crumbs={[{ href: '/techniques', label: 'Techniques' }, { href: `/techniques/${t.slug}`, label: t.name }]}
            jsonLd={{ '@context': 'https://schema.org', '@type': 'Article', headline: `${t.name}: a sudoku technique`, description: t.summary, mainEntityOfPage: `${BASE_URL}/techniques/${t.slug}`, inLanguage: 'en' }}
        >
            <p><strong>Needed from:</strong> {t.level}.</p>
            <h2>The idea</h2>
            {t.body.map((para, k) => <p key={k}>{para}</p>)}
            <figure>
                <GridDiagram cells={t.diagram.cells} alt={t.diagram.alt} />
                <figcaption>{t.diagram.caption} Marked cells are the pattern, the answer or the candidates that can be removed (shown with ×).</figcaption>
            </figure>
            <h2>How to spot it</h2>
            <ol>{t.spot.map((s, k) => <li key={k}>{s}</li>)}</ol>
            <h2>Common mistakes</h2>
            <ul>{t.mistakes.map((s, k) => <li key={k}>{s}</li>)}</ul>
            <h2>Practise it</h2>
            <p>
                Choose a level that needs this technique, turn on pencil notes, and ask for a hint when you are stuck. The hint names the technique and highlights the cells it uses.
                See all levels on <Link href="/how-to-play">how to play</Link>.
            </p>
            <div className="pager">
                {prev ? <Link href={`/techniques/${prev.slug}`}>← {prev.name}</Link> : <span />}
                {next ? <Link href={`/techniques/${next.slug}`}>{next.name} →</Link> : <span />}
            </div>
        </ArticlePage>
    );
}
