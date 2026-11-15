import Link from 'next/link';
import type { ReactNode } from 'react';

/** Frame for the guide pages: a way back, a breadcrumb trail, one h1 and readable prose, with a call to play at the end. */
export default function ArticlePage({ title, lead, crumbs = [], children, jsonLd }: { title: string; lead: string; crumbs?: Array<{ href: string; label: string }>; children: ReactNode; jsonLd?: object }) {
    return (
        <div className="app">
            <main id="main" tabIndex={-1} className="panel legal article">
                <nav aria-label="Breadcrumb" className="back">
                    <Link href="/">Play</Link>
                    {crumbs.map((c) => <span key={c.href}> / <Link href={c.href}>{c.label}</Link></span>)}
                </nav>
                <h1>{title}</h1>
                <p className="lead">{lead}</p>
                {children}
                <p className="play-cta"><Link href="/" className="cta-link">Play a puzzle</Link></p>
                {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
            </main>
        </div>
    );
}
