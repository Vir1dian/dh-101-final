import { bibliography } from '../content/bibliography'
import type { BibliographyEntry } from '../content/types'
import { Markdown } from './Markdown'
import PaperCard from './PaperCard'
import './Bibliography.css'

// Groups inside the annotated bibliography. The dataset ('data') and other works cited ('cited') have
// cards of their own, `Dataset` and `OtherWorksCited` below.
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

/** The dataset the project is built on, in a card of its own above the annotated bibliography. */
export function Dataset() {
  const entries = entriesOf('data')
  if (entries.length === 0) return null
  return (
    <PaperCard id="dataset" title="Dataset" tone="id" className="dataset">
      <EntryList entries={entries} />
    </PaperCard>
  )
}

/** Works the narrative cites that aren't in the annotated bibliography, in a card of their own below it. */
export function OtherWorksCited() {
  const entries = entriesOf('cited')
  if (entries.length === 0) return null
  return (
    <PaperCard id="other-works-cited" title="Other Works Cited">
      <EntryList entries={entries} />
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
      {groups.map((group) => (
        <section key={group.kind} className="bibliography__group" aria-label={group.title}>
          <h3>{group.title}</h3>
          <EntryList entries={group.entries} />
        </section>
      ))}
    </PaperCard>
  )
}
