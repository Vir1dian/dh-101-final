import { NavLink } from 'react-router'
import thumbWatermark from '../assets/nav/thumbwatermark.png'
import './ChapterMenu.css'

export type SlipItem = {
  to: string
  /** Shown in the numeral column: 'i', 'ii'… or '>' */
  mark: string
  title: string
  /** Only "current" on exactly this address (not on pages under it). */
  end?: boolean
}

/**
 * A paper slip of links under a nav tab (Figma "Analysis Navigation"): the chapter slip under
 * Analysis and, since Dec 8, the section slip under About in light blue (`tone="blue"`). It's
 * always on the page, tucked out of sight behind the nav bar, and slides down when `open`;
 * it grows to fit the longest title. NavBar decides when it's open.
 */
export default function SlipMenu({
  id,
  open,
  onPick,
  label,
  items,
  tone,
}: {
  id: string
  open: boolean
  onPick: () => void
  /** What the list is, for screen readers, e.g. "Analysis chapters". */
  label: string
  items: SlipItem[]
  tone?: 'blue'
}) {
  const classes = ['chapter-menu', tone === 'blue' && 'chapter-menu--blue', open && 'chapter-menu--open']
    .filter(Boolean)
    .join(' ')
  return (
    <div className={classes}>
      <div className="chapter-menu__drop">
        <div className="chapter-menu__slip" id={id}>
          <ul className="chapter-menu__list" aria-label={label}>
            {items.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end} className="chapter-menu__link" onClick={onPick}>
                  <span className="chapter-menu__num" aria-hidden="true">
                    {item.mark}
                  </span>
                  <span className="chapter-menu__title">{item.title}</span>
                </NavLink>
              </li>
            ))}
          </ul>
          <span className="chapter-menu__watermark" aria-hidden="true">
            <img src={thumbWatermark} alt="" />
          </span>
        </div>
      </div>
    </div>
  )
}
