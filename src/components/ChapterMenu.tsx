import { chapters } from '../content/analysis'
import { roman } from '../lib/roman'
import SlipMenu from './SlipMenu'

/**
 * The paper slip of chapter links under the Analysis tab (Figma "Analysis Navigation"). The list
 * comes from content/analysis.ts, so a new chapter shows up here, numeral and all.
 */
export default function ChapterMenu({ id, open, onPick }: { id: string; open: boolean; onPick: () => void }) {
  return (
    <SlipMenu
      id={id}
      open={open}
      onPick={onPick}
      label="Analysis chapters"
      items={[
        { to: '/analysis', end: true, mark: '>', title: 'Chapters' },
        ...chapters.map((chapter, index) => ({
          to: `/analysis/${chapter.slug}`,
          mark: roman(index + 1),
          title: chapter.title,
        })),
      ]}
    />
  )
}
