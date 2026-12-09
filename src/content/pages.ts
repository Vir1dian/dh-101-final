// Page settings. The words live in the .md files next to this one (exported
// from Google Docs); this file only says how to lay them out.
//
// Each top-level heading in a .md file becomes one card. To style a card, add
// its heading as a slug under `cards` ("Research Questions" → 'research-questions').

import type { HeroConfig, PageConfig } from './types'

import homeBody from './pages/home.md?raw'
import aboutBody from './pages/about.md?raw'
import dataBody from './pages/data.md?raw'
import sourcesBody from './pages/sources.md?raw'
import analysisBody from './pages/analysis.md?raw'

// Hero background clip and its first frame, in src/assets/hero/. To swap in a
// new cut, point these two lines at the new files. See the README for size tips.
import heroClip from '../assets/hero/DH101HeroV1.mp4'
import heroPoster from '../assets/hero/DH101HeroV1-poster.jpg'

export const hero: HeroConfig = {
  title: 'Immigration Archive',
  // Optional lines under the title (taken off Dec 8; uncomment to bring one back):
  // kicker: 'UCLA DH 101',
  // description: 'How U.S. refugee admissions shifted across states and administrations',
  cta: 'Explore',
  // What the clip shows, in order (screen readers get this instead of the video).
  caption:
    'A bus in the Atacama Desert, a plane leaving Alicante, a ferry in Istanbul and a train crossing a bridge',
  video: {
    src: heroClip,
    poster: heroPoster,
    credit: 'Footage: Florian Delée, Antonio Sáez, zeynep yılmaz and David Pickup / Pexels',
  },
}

export const homePage: PageConfig = {
  title: 'Home',
  sourceDoc: '',
  body: homeBody,
  cards: {
    // Paragraph Template 3 (no card, rules above and below) since Dec 8; it was tone: 'sage'
    // with ruled: true. Other looks: tone: 'paper' (plain card) or 'id' (framed ID page).
    'what-is-immigration-archive': { tone: 'open' },
    // each numbered question becomes an ID card: ID.RQ.1, ID.RQ.2…
    'research-questions': { layout: 'id-cards', idLabel: 'ID.RQ.' },
  },
}

export const aboutPage: PageConfig = {
  title: 'About',
  sourceDoc: '',
  body: aboutBody,
  cards: {
    'meet-the-team': { tone: 'board', lead: true },
    'project-methodology': { tone: 'open' },
  },
  // One page per section, listed in the light-blue slip under the About tab (Melvin's idea,
  // Dec 8): /about, /about/methodology, /about/acknowledgements. A new card heading in about.md
  // only shows once its slug is added to a section here.
  sections: [
    { slug: '', label: 'The Team', cards: ['meet-the-team'] },
    { slug: 'methodology', label: 'Project Methodology', cards: ['project-methodology'] },
    { slug: 'acknowledgements', label: 'Acknowledgements', cards: ['acknowledgements', 'ai-disclosure'] },
  ],
}

/** Address of an About section: '' → /about, 'methodology' → /about/methodology. */
export const aboutPath = (slug: string) => (slug ? `/about/${slug}` : '/about')

/** On the About page, the member cards go inside this card (the clipboard). */
export const teamCardsIn = 'meet-the-team'

export const dataPage: PageConfig = {
  title: 'Data',
  sourceDoc: '',
  body: dataBody,
  // mixing the three paragraph styles; change freely
  cards: {
    'about-the-dataset': { tone: 'id' },
    processing: { tone: 'open' },
  },
}

export const sourcesPage: PageConfig = {
  title: 'Sources',
  sourceDoc: '',
  body: sourcesBody,
}

// The chapter blocks under the intro come from analysis.ts.
export const analysisPage: PageConfig = {
  title: 'Analysis',
  sourceDoc: '',
  body: analysisBody,
  cards: {
    analysis: { tone: 'open' },
  },
}
