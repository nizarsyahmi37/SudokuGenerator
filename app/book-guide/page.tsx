import type { Metadata } from 'next';
import Link from 'next/link';
import ArticlePage from '../../components/ArticlePage';
import { BASE_URL, SITE } from '../../lib/site';

const TITLE = 'How to make a sudoku puzzle book';
const DESCRIPTION = 'A practical guide to planning, building and printing a sudoku puzzle book: levels, page sizes, bleed, spine, covers, large print, ISBN and barcodes.';
export const metadata: Metadata = { title: `${TITLE} · ${SITE.name}`, description: DESCRIPTION, alternates: { canonical: '/book-guide' } };

export default function BookGuidePage() {
    return (
        <ArticlePage
            title={TITLE}
            lead="Turn the puzzles you like into a finished book, for yourself, for a class or for print-on-demand. This guide explains the choices and what each setting in the book maker does."
            crumbs={[{ href: '/book-guide', label: 'Puzzle book guide' }]}
            jsonLd={{ '@context': 'https://schema.org', '@type': 'HowTo', name: TITLE, description: DESCRIPTION, url: `${BASE_URL}/book-guide`, inLanguage: 'en',
                step: ['Choose how many puzzles of each level', 'Choose digital or print-ready output and a page size', 'Pick a theme and set the title and details', 'Build, preview and download'].map((name, i) => ({ '@type': 'HowToStep', position: i + 1, name })) }}
        >
            <h2>1. Plan the contents</h2>
            <p>
                Open <strong>Make a book</strong> and choose how many puzzles of each of the ten levels to include. A book for beginners might hold mostly levels 1 to 3, a mixed collection a few of each, and a challenge book levels 7 to 10.
                A book code (starting with <code>B1.</code>) records your seed and the ten counts, so you can rebuild exactly the same book later by pasting it back in.
            </p>
            <p>
                One or two puzzles go on each page. One per page gives larger boards that are easier on the eyes; two per page makes a cheaper, thinner book. Solutions go at the back, four to a page. Large print raises the type size, puts one puzzle on each page and two solutions on each page.
            </p>

            <h2>2. Digital or print-ready</h2>
            <p>
                A <strong>digital</strong> book is one PDF for screens and home printers, in A4, A5, A6, B5 or Letter. It has a front cover, a how-to-play page, contents, the puzzles and the answer key. This is the quickest route and is fine for sharing with friends or a class.
            </p>
            <p>
                A <strong>print-ready</strong> book is made for a print-on-demand service such as Amazon KDP, IngramSpark or Lulu. It produces an interior PDF, with bleed and extra inside margin for the binding, and a separate cover wrap with back cover, spine and front cover.
                Choose a trim size the service offers, such as 6 × 9 in or 8.5 × 11 in.
            </p>

            <h3>Bleed, margins and crop marks</h3>
            <p>
                Bleed is a strip of background that runs past the trim edge so that no white sliver shows if the knife cuts slightly off. The usual size is 0.125 in (3.175 mm). KDP wants bleed on the outer edges; IngramSpark and Lulu want it on all sides, so the builder lets you pick.
                The inside margin grows with the page count, because thicker books curl away from the spine. Crop marks are optional, and most services ask you not to add them.
            </p>
            <h3>Paper, page count and spine</h3>
            <p>
                White and cream paper have slightly different thickness, and the spine width is worked out from the page count and the stock. Spine text is only drawn when there are enough pages for it to fit, which is also what print services require.
                The printer&apos;s own cover calculator is the final word: check the number it gives for your page count before you upload.
            </p>

            <h2>3. Style and details</h2>
            <p>
                Pick one of the ten themes and decide between light or dark paper. Dark pages look striking on screen but use a lot of ink on paper, so choose light for printed books, or use the <strong>ink saver</strong>.
                Ink saver prints in black and white only, with no coloured fills or cover picture, and writes all of it in pure black ink instead of mixing it from several inks, which is cleaner and cheaper to print.
            </p>
            <p>
                Give the book a title, an author or publisher name, and a copyright page. If you have an <strong>ISBN</strong>, type it in: it is checked as you type, printed on the copyright page and, for a print book, drawn as a barcode on the back cover.
                Without an ISBN, leave the white box on the back cover empty, and a service like KDP will place its own barcode there. Names such as &quot;The Amber Fox&quot; can be added to every puzzle, and up to 20 lined, dotted or blank notes pages can be added after the solutions.
            </p>
            <h3>The cover</h3>
            <p>
                You can write your own subtitle, choose cover colours (text colours adjust so they stay readable) and add a picture. If you add a picture, describe it, so that readers using screen readers know what it shows.
                A live preview shows the cover as you edit, without building the whole book.
            </p>
            <h3>Other languages</h3>
            <p>
                Titles can be in Latin, Cyrillic, Greek, Arabic, Hebrew, Devanagari or Thai scripts, with right-to-left text laid out correctly. For Chinese, Japanese or Korean, add your own font file; it stays on your device and is embedded only if needed.
            </p>

            <h2>4. Build, preview and check</h2>
            <p>
                Press <strong>Build book</strong>. The PDF is made on your device in the background, with progress and a cancel button, so a large book will not freeze the page. Flip through the preview, and download the files when you are happy.
                If your printer offers a previewer, upload to it and check the cover, the spine and the margins before ordering copies. Order a printed proof copy of any book you plan to sell.
            </p>

            <h2>Accessibility of the finished book</h2>
            <p>
                The PDFs are tagged, with a title, a language, bookmarks and embedded fonts. Every grid has a text description that lists the digits row by row, colours are checked for contrast, and large print is available.
                Read more in the <Link href="/accessibility">accessibility statement</Link>.
            </p>

            <h2>Keep it repeatable</h2>
            <p>
                The same seed, counts and settings always make the same book. Keep your book code with your project files: if you want a second edition with different puzzles, change the seed; if you want a reprint, paste the code.
                Two different books can, very rarely, share a puzzle by chance, but no puzzle is repeated inside one book.
            </p>
            <p>New here? Start with <Link href="/how-to-play">how to play</Link>, then learn the <Link href="/techniques">solving techniques</Link>.</p>
        </ArticlePage>
    );
}
