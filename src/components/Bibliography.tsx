import { bibliography } from '../content/bibliography'
import type { BibliographyEntry } from '../content/types'
import { Markdown } from './Markdown'
import PaperCard from './PaperCard'
import './Bibliography.css'

// Groups inside the annotated bibliography, headed only when more than one has entries.
// The dataset ('data') has its own card, `Dataset` below.
const GROUPS: { kind: BibliographyEntry['kind']; title: string }[] = [
  { kind: 'scholarship', title: 'Scholarship' },
  { kind: 'tool', title: 'Tools & Methods' },
]

// Alphabetical by citation, ignoring punctuation and a leading "The"/"A"/"An"
// (so an untitled work like “The Biden Administration…” files under B).
const sortKey = (entry: BibliographyEntry) =>
  entry.citation
    .replace(/[^\p{L}\p{N} ]/gu, '')
    .toLowerCase()
    .replace(/^(the|a|an) /, '')

const entriesOf = (kind: BibliographyEntry['kind']) =>
  bibliography.filter((entry) => entry.kind === kind).sort((a, b) => sortKey(a).localeCompare(sortKey(b)))

/** Citations with their collapsed annotations, as in a printed bibliography. */
function EntryList({ entries }: { entries: BibliographyEntry[] }) {
  return (
    <ul className="bibliography">
      {entries.map((entry) => (
        <li key={entry.citation}>
          <div className="bibliography__citation">
            <Markdown source={entry.citation} />
          </div>
          {entry.annotation && (
            <details className="bibliography__annotation">
              <summary>Annotation</summary>
              <Markdown source={entry.annotation} />
            </details>
          )}
          {entry.url && (
            <a className="bibliography__link" href={entry.url}>
              {entry.url}
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}

/**
 * The dataset the project is built on, in a card of its own: above the annotated bibliography
 * on the Sources page, and at the top of the Data page `withDocumentation` (its data dictionaries).
 */
export function Dataset({ withDocumentation = false }: { withDocumentation?: boolean }) {
  const entries = entriesOf('data')
  if (entries.length === 0) return null
  const documented = withDocumentation ? entries.filter((entry) => entry.documentation) : []
  return (
    <PaperCard id="dataset" title="Dataset" tone="id" className="dataset">
      <EntryList entries={entries} />
      {documented.map((entry) => (
        <div key={entry.citation} className="dataset__documentation">
          <Markdown source={`Documentation: ${entry.documentation}`} />
        </div>
      ))}
    </PaperCard>
  )
}

/** The annotated bibliography: our secondary sources, grouped by kind. */
export default function Bibliography() {
  const groups = GROUPS.map((group) => ({ ...group, entries: entriesOf(group.kind) })).filter(
    (group) => group.entries.length > 0,
  )

  return (
    <PaperCard id="annotated-bibliography" title="Annotated Bibliography">
      {groups.length === 1 ? (
        <EntryList entries={groups[0].entries} />
      ) : (
        groups.map((group) => (
          <section key={group.kind} className="bibliography__group" aria-label={group.title}>
            <h3>{group.title}</h3>
            <EntryList entries={group.entries} />
          </section>
        ))
      )}
    </PaperCard>
  )
}
