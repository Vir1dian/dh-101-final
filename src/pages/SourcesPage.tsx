import Bibliography, { Dataset } from '../components/Bibliography'
import { MarkdownCards } from '../components/Markdown'
import { sourcesPage } from '../content/pages'
import { site } from '../content/site'
import { pageTitle } from '../lib/site-url'

export default function SourcesPage() {
  return (
    <div className="page">
      <title>{pageTitle(sourcesPage.title, site.title)}</title>
      {/* the intro card's heading ("Sources") is the page's h1 */}
      <MarkdownCards source={sourcesPage.body} cards={sourcesPage.cards} firstCard="h1" />
      <Dataset />
      <Bibliography />
    </div>
  )
}
