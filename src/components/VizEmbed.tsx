import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { visualizations } from '../content/visualizations'
import type { Visualization } from '../content/types'
import { withBase } from '../lib/site-url'
import './VizEmbed.css'

const byId = new Map<string, Visualization>(visualizations.map((viz) => [viz.id, viz]))

/** Height of the toolbar Tableau adds under every embed ("View on Tableau Public", Share…). */
const TABLEAU_TOOLBAR = 27

/**
 * Tableau never shrinks its own text, so in a narrow card a chart's title and legend crowd out
 * the chart itself. Below this width (phones, small tablets) a Tableau embed is laid out this
 * wide and shrunk to fit the card, like a picture.
 */
const TABLEAU_MIN_LAYOUT_WIDTH = 700

/**
 * In a frame shorter than this, Tableau swaps a dashboard for its phone layout, which runs taller
 * than the frame and has to scroll. Taller frames never need to (see `scrolling` below).
 */
const TABLEAU_PHONE_HEIGHT = 520

/** A sideways-scrolling dashboard (`scrollX`) is shrunk to fit the height cap, but never below this. */
const SIDEWAYS_MIN_SCALE = 0.7

/** Room for the scroll bar under a sideways dashboard (VizEmbed.css draws it 14 px tall). */
const SIDEWAYS_SCROLLBAR = 16

/** The element's rendered size, kept up to date as the window resizes. */
function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const { width, height } = el.getBoundingClientRect()
      setSize((old) => (old.width === width && old.height === height ? old : { width, height }))
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, size] as const
}

/** Width ÷ height of a CSS aspect ratio such as '16 / 10' or '1000 / 827'. */
function ratioOf(aspectRatio: string) {
  const [width, height = 1] = aspectRatio.split('/').map((part) => Number(part))
  return width / height
}

/**
 * The size an iframe is laid out at, and how much it's shrunk to fit its box.
 * Undefined means it simply fills the box.
 */
function layoutFor(viz: Visualization, box: { width: number; height: number }) {
  if (!box.width) return undefined
  if (viz.fixedSize) {
    const width = viz.fixedSize.width
    const height = viz.fixedSize.height + (viz.kind === 'tableau' ? TABLEAU_TOOLBAR : 0)
    return { width, height, scale: Math.min(1, box.width / width) }
  }
  if (viz.kind === 'tableau' && box.width < TABLEAU_MIN_LAYOUT_WIDTH) {
    const scale = box.width / TABLEAU_MIN_LAYOUT_WIDTH
    return { width: TABLEAU_MIN_LAYOUT_WIDTH, height: box.height / scale, scale }
  }
  return undefined
}

/**
 * A fixed-size dashboard far wider than the page, like a timeline (`scrollX`). It's laid out at
 * full size and shrunk, if need be, to the height cap every embed shares (`--viz-max-height` in
 * VizEmbed.css). The site scrolls it sideways with a scroll bar it draws itself: Tableau's own
 * would sit inside its frame, where the site can't style it, and some browsers draw it almost
 * invisible.
 */
function SidewaysEmbed({
  viz,
  width,
  height,
  descriptionId,
}: {
  viz: Visualization
  width: number
  height: number
  descriptionId: string
}) {
  // The cap in pixels, read off an invisible element as tall as --viz-max-height.
  const [capRef, cap] = useSize<HTMLDivElement>()
  const fit = (cap.height - SIDEWAYS_SCROLLBAR) / height
  const scale = Math.min(1, Math.max(SIDEWAYS_MIN_SCALE, fit))
  const scrollerRef = useRef<HTMLDivElement>(null)
  const shownScale = useRef(scale)
  /** Where the reader has scrolled to, in the dashboard's own pixels; starts at `scrollXStart`. */
  const position = useRef(viz.scrollXStart ?? 0)

  // Show that spot again whenever the scale changes (and at the start).
  useLayoutEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    scroller.scrollLeft = position.current * scale
    shownScale.current = scale
  }, [scale])

  return (
    <div className="viz__frame">
      <div ref={capRef} className="viz__height-cap" aria-hidden="true" />
      <div
        ref={scrollerRef}
        className="viz__scroller"
        tabIndex={0}
        role="region"
        aria-label={`${viz.title} (scrolls sideways)`}
        onScroll={(event) => {
          position.current = event.currentTarget.scrollLeft / shownScale.current
        }}
      >
        <div className="viz__sizer" style={{ width: `${width * scale}px`, height: `${height * scale}px` }}>
          <iframe
            src={viz.embedUrl}
            title={viz.title}
            loading="lazy"
            allowFullScreen
            aria-describedby={descriptionId}
            scrolling="no"
            className="viz__scaled"
            style={{
              width: `${width}px`,
              height: `${height}px`,
              transform: scale < 1 ? `scale(${scale})` : undefined,
            }}
          />
        </div>
      </div>
    </div>
  )
}

/** A chart / map / embed from content/visualizations.ts, with caption and credit. */
export default function VizEmbed({ id }: { id: string }) {
  const viz = byId.get(id)
  const [frameRef, frameSize] = useSize<HTMLDivElement>()

  if (!viz) {
    return (
      <p className="viz viz--missing" role="note">
        No visualization with id “{id}”. Check the id in src/content/visualizations.ts.
      </p>
    )
  }

  const descriptionId = `viz-${viz.id}-description`
  const fixed = viz.embedUrl && viz.kind !== 'image' ? viz.fixedSize : undefined
  const toolbar = viz.kind === 'tableau' ? TABLEAU_TOOLBAR : 0

  let frame
  if (fixed && viz.scrollX) {
    frame = (
      <SidewaysEmbed viz={viz} width={fixed.width} height={fixed.height + toolbar} descriptionId={descriptionId} />
    )
  } else {
    // The frame keeps its shape. Where the card's full width would make it taller than the cap,
    // it narrows instead (and CSS centres it); a fixed-size dashboard never grows past its size.
    // An embed that fits itself to any frame (`height`, e.g. TimelineJS) has no shape to keep:
    // it fills the card's width at that height, capped like every other embed.
    const shape = fixed ? `${fixed.width} / ${fixed.height + toolbar}` : (viz.aspectRatio ?? '16 / 9')
    const widest = fixed ? `${fixed.width}px` : '100%'
    const frameStyle: CSSProperties =
      viz.height && !fixed
        ? { height: `min(${viz.height}px, var(--viz-max-height))` }
        : {
            aspectRatio: shape,
            maxWidth: `min(${widest}, var(--viz-max-height) * ${ratioOf(shape)})`,
          }

    let media
    if (viz.kind === 'image' && viz.image) {
      media = <img src={withBase(viz.image)} alt={viz.description} loading="lazy" />
    } else if (viz.embedUrl) {
      const layout = layoutFor(viz, frameSize)
      // Tableau sizes itself to its frame, rounding up when the frame comes out a fraction of a
      // pixel (common at 125% or 150% display scaling). Scroll bars then appear to reveal that
      // last pixel, take room from Tableau, and keep it overflowing, so they never go away.
      // A frame tall enough for the full layout never needs to scroll, so it's told not to;
      // a shorter one gets Tableau's phone layout, which does.
      const frameHeight = layout ? layout.height : frameSize.height
      media = (
        <iframe
          src={viz.embedUrl}
          title={viz.title}
          loading="lazy"
          allowFullScreen
          aria-describedby={descriptionId}
          scrolling={viz.kind === 'tableau' ? (frameHeight >= TABLEAU_PHONE_HEIGHT ? 'no' : 'auto') : undefined}
          className={layout ? 'viz__scaled' : undefined}
          style={
            layout && {
              width: `${layout.width}px`,
              height: `${layout.height}px`,
              transform: layout.scale < 1 ? `scale(${layout.scale})` : undefined,
            }
          }
        />
      )
    } else {
      media = (
        <div className="viz__placeholder">
          <span className="viz__placeholder-label">Visualization placeholder</span>
          <span>{viz.title}</span>
        </div>
      )
    }

    frame = (
      <div ref={frameRef} className="viz__frame" style={frameStyle}>
        {media}
      </div>
    )
  }

  return (
    <figure className="viz">
      {frame}
      <figcaption className="viz__caption">
        <span className="viz__title">{viz.title}.</span> {viz.caption}
        <span className="viz__credit">
          {viz.credit}
          {viz.link && (
            <>
              {' · '}
              {/* says which chart too, for screen readers listing a page's links */}
              <a href={viz.link}>
                {viz.kind === 'tableau' ? 'Open in Tableau Public' : 'Open the original'}
                <span className="visually-hidden">: {viz.title}</span>
              </a>
            </>
          )}
        </span>
      </figcaption>
      {viz.kind !== 'image' && (
        <details className="viz__description">
          <summary>Text description</summary>
          <p id={descriptionId}>{viz.description}</p>
        </details>
      )}
    </figure>
  )
}
