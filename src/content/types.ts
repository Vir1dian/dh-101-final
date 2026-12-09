// Shapes for everything in src/content. If you leave out a required field
// (say, a visualization's caption or description), `npm run build` fails and
// tells you which one, so it gets fixed before it goes live.

/**
 * Card styles. 'paper', 'sage', 'sky': Figma Paragraph Template 1 in different colours.
 * 'id': Paragraph Template 2 (framed ID page). 'open': Paragraph Template 3 (rules above and
 * below, no card). 'board': the About page's dark clipboard panel.
 */
export type Tone = 'paper' | 'sage' | 'sky' | 'id' | 'open' | 'board'

/** Optional styling for one card. Cards come from the top-level headings in a page's Markdown. */
export type CardOptions = {
  /**
   * 'card' (default): a paper card. 'id-cards': the heading sits on the dark page and
   * each item of the section's list becomes its own ID card (Home research questions).
   */
  layout?: 'card' | 'id-cards'
  /** For 'id-cards': text before each card's number, e.g. 'ID.RQ.' → ID.RQ.1, ID.RQ.2… */
  idLabel?: string
  /** Background colour. Default: 'paper'. */
  tone?: Tone
  /** Thin rule under every paragraph / list item (Home intro + research questions style). */
  ruled?: boolean
  /** Number list items i, ii, iii… in bold (research questions style). */
  numerals?: boolean
  /** Larger body text (About intro style). */
  lead?: boolean
  /**
   * Image beside the text with a caption under it (Home intro style). Leave
   * `src` empty to show a placeholder box; once there's an image, `alt` is required.
   */
  figure?: { src: string; alt: string; caption?: string } | { src?: undefined; alt?: string; caption?: string }
  /** Faint decorative image in the top-right corner. */
  decoration?: { src: string }
}

export type PageConfig = {
  /** Shown in the browser tab. */
  title: string
  /** Link to the Google Doc the text comes from, so everyone knows where to edit it. */
  sourceDoc?: string
  /** The page text: a Google Docs → Markdown export, imported with `?raw`. */
  body: string
  /**
   * Styling per card, keyed by the card's heading as a slug:
   * "Research Questions" → 'research-questions'. Cards not listed here use the defaults.
   */
  cards?: Record<string, CardOptions>
  /** Split the cards into sections with their own pages (About). Without sections, every card shows. */
  sections?: PageSection[]
}

/** One section of a page (About): its own page, listed in the slip under the page's nav tab. */
export type PageSection = {
  /** Address after the page's own: 'methodology' → /about/methodology. '' is the page itself. */
  slug: string
  /** Its name in the slip and in the links at the top of the page. */
  label: string
  /** The cards it shows, by heading slug, e.g. 'meet-the-team'. */
  cards: string[]
}

export type Chapter = PageConfig & {
  /** URL segment: /analysis/<slug> */
  slug: string
  /** One line under the title in the chapter's block (Analysis page list + top of its own page). */
  summary: string
  /** Line in the block's bottom-right corner: what the photo shows (Figma "Image Description"). */
  caption?: string
  /** Photo behind the block. Without one, the block shows the hero's plain darkened background. */
  image?: ChapterImage
}

export type ChapterImage = {
  /** The photo: import it at the top of analysis.ts. */
  src: string
  /**
   * Which part of the photo to keep when the block crops it, as two percentages
   * (left→right, top→bottom), e.g. '70% 40%'. Default '50% 50%' (the middle).
   * On wide screens the block is a thin strip, so the second number picks the
   * horizontal band that shows; on phones it's closer to square, so the first
   * number picks the slice.
   */
  focus?: string
  /** Who took it and where it's from, e.g. 'Photo: Jane Doe / Pexels'. Shown after the caption. */
  credit?: string
}

export type HeroConfig = {
  title: string
  /** Small line under the title, e.g. the course. Leave out for none. */
  kicker?: string
  /** One-line summary under the title. Leave out for none. */
  description?: string
  cta: string
  /** Line in the bottom-right corner, e.g. what the background clip shows. */
  caption?: string
  /** Looping background clip. Without one, the hero shows its plain darkened background. */
  video?: {
    /** The clip: import it at the top of pages.ts (MP4 plays in every browser). */
    src: string
    /** Still frame shown while the clip loads, and instead of it for visitors who turn off motion. */
    poster?: string
    /** Who made the footage; shown after the caption. */
    credit?: string
  }
}

export type Member = {
  name: string
  role: string
  major?: string
  details?: string
  /**
   * Links shown under CONTACT, in a row. A LinkedIn profile shows as LinkedIn's logo. Any other
   * link shows a link icon and `label`, a short name such as 'GitHub' or 'Portfolio' (without
   * one, the site's address, e.g. 'github.com').
   */
  contact?: { href: string; label?: string }[]
  /** Import the image file at the top of team.ts and put it here. */
  photo?: string
}

export type VisualizationKind =
  | 'tableau'
  | 'flourish'
  | 'datawrapper'
  | 'arcgis'
  | 'voyant'
  | 'iframe'
  | 'image'

export type Visualization = {
  /** Used in Markdown as [[viz:<id>]] */
  id: string
  title: string
  kind: VisualizationKind
  /**
   * URL the iframe loads. Leave '' until it's published; a placeholder box shows instead.
   * Tableau Public: https://public.tableau.com/views/<Workbook>/<View>?:showVizHome=no&:embed=true
   */
  embedUrl?: string
  /** The original's own page (e.g. its Tableau Public profile page), linked under the chart. */
  link?: string
  /** For kind 'image': a path inside /public, e.g. '/images/chart.png'. */
  image?: string
  /**
   * CSS aspect ratio of the embed, e.g. '16 / 9' (default) or '4 / 3'. Ignored while `fixedSize` or
   * `height` is set. Every embed keeps its shape and is never taller than 80% of the window, so on
   * short screens it narrows and sits centred in the card.
   */
  aspectRatio?: string
  /**
   * For an embed that arranges itself to fit any frame, like a TimelineJS timeline: the frame's
   * height in px, e.g. 650. The frame then fills the card's width at that height instead of
   * keeping `aspectRatio`, and is still never taller than 80% of the window.
   */
  height?: number
  /**
   * Only for a Tableau dashboard left at a fixed size (Tableau: Dashboard → Size → Fixed size):
   * the size Tableau shows there, e.g. { width: 1000, height: 800 }. The site then shows the whole
   * dashboard at that size, centred, and shrinks it to fit narrower cards, like a picture.
   * Delete it once the dashboard is set to Automatic; it then fills its box like a single sheet.
   */
  fixedSize?: { width: number; height: number }
  /**
   * Only with `fixedSize`, for a dashboard much wider than any card that readers scroll sideways
   * (e.g. a timeline): show its full height, shrunk if need be to the height cap every embed
   * shares (80% of the window; never below 70%), with the site's own scroll bar along the bottom,
   * instead of shrinking the whole dashboard to fit the card.
   */
  scrollX?: boolean
  /**
   * Only with `scrollX`: where the dashboard opens, in the dashboard's own pixels from its left
   * edge (as Tableau measures it, before any shrinking). Default 0, the left edge.
   */
  scrollXStart?: number
  /** Shown under the chart: what it shows and why it matters. */
  caption: string
  /** Text alternative for screen readers: the key pattern in words. */
  description: string
  /** Data source, tool, and who made it. */
  credit: string
}

export type BibliographyEntry = {
  /** Full citation in Markdown; wrap titles in *asterisks* for italics. */
  citation: string
  /** Annotation in Markdown (optional while drafting). */
  annotation?: string
  /** Link to the source, if there is one. */
  url?: string
  /** For a 'data' entry: a Markdown link to its documentation, shown under the citation on the Data page. */
  documentation?: string
  /**
   * 'data' entries (our dataset) get a "Dataset" card of their own: above the annotated
   * bibliography on the Sources page and at the top of the Data page. The others go in the
   * annotated bibliography, under a heading per kind when more than one kind has entries.
   */
  kind: 'data' | 'scholarship' | 'tool'
}
