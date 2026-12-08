import { Link, useParams } from 'react-router'
import ChapterBlock from '../components/ChapterBlock'
import { MarkdownCards } from '../components/Markdown'
import { chapters } from '../content/analysis'
import { site } from '../content/site'
import { sameHeading, toSections } from '../lib/markdown'
import { pageTitle } from '../lib/site-url'
import NotFoundPage from './NotFoundPage'
import './pages.css'

/** One Analysis chapter: /analysis/<slug> */
export default function ChapterPage() {
  const { slug } = useParams()
  const index = chapters.findIndex((chapter) => chapter.slug === slug)
  if (index === -1) return <NotFoundPage />

  const chapter = chapters[index]
  const previous = chapters[index - 1]
  const next = chapters[index + 1]
  // The chapter's text usually opens under a heading with the chapter's own name, which the
  // header right above already shows (as the page's h1), so that first card goes without a title.
  const [first] = toSections(chapter.body)
  const repeatsTitle = first?.title !== undefined && sameHeading(first.title, chapter.title)

  return (
    <div className="page">
      <title>{pageTitle(chapter.title, site.title)}</title>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/analysis">Analysis</Link>
        <span aria-hidden="true"> / </span>
        <span>
          Chapter {index + 1} of {chapters.length}
        </span>
      </nav>
      {/* the chapter's block from the Analysis page, as this page's header (its title is the h1) */}
      <ChapterBlock chapter={chapter} number={index + 1} />
      <MarkdownCards source={chapter.body} cards={chapter.cards} firstCard={repeatsTitle ? 'untitled' : undefined} />
      <nav className="chapter-nav" aria-label="Chapters">
        {/* the arrows are for the eye; screen readers hear "previous chapter" / "next chapter" */}
        {previous ? (
          <Link className="button" to={`/analysis/${previous.slug}`} rel="prev">
            <span aria-hidden="true">←&nbsp;</span>
            {previous.title}
            <span className="visually-hidden"> (previous chapter)</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link className="button" to={`/analysis/${next.slug}`} rel="next">
            {next.title}
            <span className="visually-hidden"> (next chapter)</span>
            <span aria-hidden="true">&nbsp;→</span>
          </Link>
        )}
      </nav>
    </div>
  )
}
