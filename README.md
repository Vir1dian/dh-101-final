# Immigration Archive

UCLA DH 101 final project by Travel Crew. A static site built with Vite, React and TypeScript, published to GitHub Pages at **https://vir1dian.github.io/dh-101-final/**.

The design follows the Figma file *UCLA-Projects → DH101 - Project Website (V1)*.

## Run it locally

[Node.js](https://nodejs.org) 22.22+ required

```bash
npm install
npm run dev      # http://localhost:5173/dh-101-final/
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

## Where things live

```
src/content/            ← everything the team edits
  pages/*.md            page text, exported from Google Docs
  analysis/*.md         one file per Analysis chapter
  pages.ts              page settings: card colours, images, hero text + clip, Google Doc links
  analysis.ts           chapter list and order
  team.ts               member cards on the About page
  visualizations.ts     every chart / map / embed
  bibliography.ts       annotated bibliography (Sources) + dataset card (Sources, Data)
  site.ts               site name, footer, nav tabs
src/components/         layout pieces (NavBar, Hero, PaperCard, MemberCard…)
src/styles/tokens.css   colours, fonts and sizes from Figma
```

## Updating text from Google Docs

The Google Docs are the master copy until we lock content for the showcase. To bring a Doc's changes onto the site:

1. In the Doc: **File → Download → Markdown (.md)**.
2. Replace the matching file in `src/content/pages/` or `src/content/analysis/` with the download.
3. Check the diff (the export sometimes mangles complicated lists), then commit and push.

Don't edit the prose in the `.md` files directly until the lock, or the site and the Doc will drift apart. Layout settings live in the `.ts` files, so re-exporting never wipes them.

**How a Doc becomes cards:** each top-level heading in the Doc (Heading 1 or Heading 2, whichever the Doc uses for its sections) starts a new paper card, and the heading becomes the card title. A single title heading at the very top of the Doc is skipped. Footnotes are collected in a "Notes" card at the end. On a chapter page, a first heading that just repeats the chapter's name (like "Introduction" in `01-introduction.md`) gives its card no title, since the chapter's header right above already shows it. On the Analysis and Sources pages, the first heading is the page's own title (its `h1`).

**Styling a card:** in `pages.ts`, add the heading as a slug under `cards`: "Research Questions" becomes `'research-questions'`. The options are `tone` (`'paper'`, `'sage'`, `'sky'`, `'id'`, `'open'`, `'board'`; see the Figma paragraph templates), `ruled`, `numerals`, `lead`, `figure` and `decoration`, plus `layout: 'id-cards'`, which turns each item of the section's list into an ID card like the Home research questions (see `src/content/types.ts`). If a heading gets renamed in the Doc, the browser console says which card setting no longer matches anything.

**About sections:** the About page is split into sections with their own pages: The Team (`/about`), Project Methodology (`/about/methodology`) and Acknowledgements (`/about/acknowledgements`). Like the chapters under Analysis, they're listed in a slip under the About tab (light blue instead of the chapter slip's yellow-green), and in a row of links at the top of each About page, which is what phones get (the slips stay hidden on narrow screens). They're set in `aboutPage.sections` in `pages.ts`, each with the slugs of the cards it shows, so a new heading in `about.md` only appears once its slug is added to a section.

## Charts, maps and other embeds

1. Add an entry to `src/content/visualizations.ts` with an `id`, `title`, `caption`, `description` (screen-reader text) and `credit`. The build fails if any of these are missing.
2. In the Doc, put the id on its own line where the chart should appear:

   ```
   [[viz:refugee-declines-map]]
   ```

3. When the chart is published (Tableau Public, Flourish, ArcGIS, Voyant…), paste its embed URL into `embedUrl`. Until then a placeholder box shows the spot. Put the chart's own page in `link` to add an "open the original" link under it.

   For Tableau Public, take the workbook and sheet names from the viz's address (`…/viz/<Workbook>/<Sheet>`) and use `https://public.tableau.com/views/<Workbook>/<Sheet>?:showVizHome=no&:embed=true`. A single sheet fills its box at any width; change its `aspectRatio` (default `'16 / 9'`) to give it a better shape. Tableau never shrinks its own text, so on phones and small tablets Tableau embeds are laid out 700 px wide and shrunk to fit, like a picture.

   A Tableau **dashboard** follows its own Size setting. Best: its author sets Dashboard → Size to **Automatic**, and it fills its box like a sheet. If it stays at a fixed size, add that size to its entry, e.g. `fixedSize: { width: 1000, height: 800 }` (the numbers Tableau shows under Size). The site then shows the whole dashboard at that size, centred, and shrinks it to fit narrower cards. Without `fixedSize`, a fixed dashboard gets scroll bars in a small box and sits in the top-left corner of a big one.

   No embed is taller than 80% of the reader's window (or 520 px, whichever is more, so Tableau keeps its desktop layout). Embeds keep their shape, so on short screens they narrow and sit centred in the card instead of filling its width. The cap is `--viz-max-height` at the top of `src/components/VizEmbed.css`; change it there for every embed at once.

   A **TimelineJS** timeline arranges itself to fit whatever frame it's in, so it needs a height rather than a shape. Copy the `src` from Knight Lab's embed code into `embedUrl` with `kind: 'iframe'`, change its `height=650` to `height=100%25` (otherwise the timeline stays 634 px tall inside the frame, cut off or with a gap below), and add `height: 650` to the entry. The frame then fills the card's width at that height, still under the cap. `height` works the same for any other embed that fits itself to its frame.

   A fixed dashboard that's much wider than any card and meant to be scrolled sideways, like a long Tableau timeline, also gets `scrollX: true`. Its whole height then shows in the card, shrunk if need be to the same height cap (never below 70%), and readers scroll it left and right with the site's own scroll bar. `scrollXStart` sets where it opens, in the dashboard's own pixels from its left edge (Jai's first, Tableau timeline used `scrollXStart: 5200` to open just before 2012).

   Tableau frames don't show scroll bars of their own: at 125% or 150% display scaling they'd only ever reveal a pixel of rounding, and once there they never left. The exception is a frame under 520 px tall, where Tableau switches a dashboard to its phone layout, which is taller than the frame and has to scroll.

## Team, bibliography, chapters

- **Team member:** edit `src/content/team.ts`. For a photo, add a square image to `src/assets/team/`, import it at the top of the file and set `photo`. Contact links go in `contact`: a LinkedIn profile URL shows as the LinkedIn logo; any other link shows a link icon and its `label`, a short name like `'GitHub'` (without a label, the site's address).
- **Bibliography entry:** add to `src/content/bibliography.ts`. Entries are sorted alphabetically (a leading "The", "A" or "An" is ignored); use `*asterisks*` for italic titles. The dataset (`kind: 'data'`) shows in its own "Dataset" card, above the annotated bibliography on the Sources page and at the top of the Data page, where its `documentation` link (the data dictionaries) shows under the citation. Inside the annotated bibliography, the kinds get headings ("Scholarship", "Tools & Methods") only when more than one kind has entries.
- **Analysis chapter:** add a `.md` file in `src/content/analysis/`, import it in `analysis.ts` and add an entry. The order in that list is the reading order. The dropdown under the Analysis tab picks it up automatically, numeral and all, and widens to fit the longest title. The entry's `summary` and `caption` are the text on the chapter's block (see below).

## Hero background clip

The Home hero can play a looping clip behind the title, darkened so the text stays readable (40% brightness, plus a shade along the bottom under the caption).

1. Put the clip and a still frame from it in `src/assets/hero/` (the current ones are `DH101HeroV1.mp4` and `DH101HeroV1-poster.jpg`). Use the clip's first frame, so nothing jumps when it starts playing.
2. In `src/content/pages.ts`, point the two `import` lines at them and update the `credit`. (The `kicker` and `description` lines under the title are optional; both are switched off there since Dec 8.)
3. Use `caption` to say what the clip shows; the video itself is hidden from screen readers.

Keep the file small, since every visit to the Home page loads it: MP4, no audio, 5–15 seconds that loop cleanly, 1280×720 or 1920×1080, ideally a few MB. With [ffmpeg](https://ffmpeg.org):

```bash
ffmpeg -i original.mov -an -vf scale=1920:-2 -c:v libx264 -crf 28 -preset slow -movflags +faststart hero-clip.mp4
ffmpeg -i hero-clip.mp4 -frames:v 1 hero-poster.jpg
```

The clip pauses itself while scrolled out of view. It has a pause button, and it starts paused for visitors whose system is set to reduce motion (the poster shows instead). Without a clip, the hero shows its plain dark background.

## Chapter photos

Each Analysis chapter has a block, a thin strip like the hero: it's the chapter's link on the Analysis page and the header at the top of its own page. Without a photo it shows the hero's plain dark background.

1. Put the photo in `src/assets/analysis/` (for example `introduction.jpg`).
2. In `src/content/analysis.ts`, import it at the top and add `image: { src: …, focus: '50% 50%', credit: 'Photo: … / Pexels' }` to the chapter. The commented-out lines for the Introduction show the pattern.
3. Use `caption` to say what the photo shows; the photo itself is hidden from screen readers.

The block crops the photo to fit. On wide screens it's a thin strip (about 7.7:1 at 1920 wide, so only a band about a fifth of a 3:2 photo's height shows); on phones it's closer to square. Pick landscape photos whose subject fits in a horizontal band, then set `focus` to keep it in view: the second number (top → bottom) picks the band on wide screens, the first (left → right) picks the slice on phones. Export about 2400 px wide as JPG or WebP, ideally under 300 KB.

The photo is shown at 40% brightness, with a shade that deepens toward the bottom, so the light text over it stays readable. A very bright patch right behind the title or summary (a window, a white wall) can still make them hard to read; if a new photo has one, move `focus` so the patch sits elsewhere.

## Accessibility

The course requires real headings, descriptive link text and alt text, and the rubric also asks for readable contrast and captioned, credited media. How the site handles them, so new content keeps them:

- **Headings:** use the Docs' heading styles (Heading 2 for a section, Heading 3 inside it), never bold text standing in for a heading. Every page has one `h1`: the hero on Home, the header on a chapter page, otherwise the page's name.
- **Links:** link text says where it goes ("the Data page"), never "click here". Bibliography entries keep their URL or DOI as the link, as MLA asks; the citation around it says what it is.
- **Images and charts:** chapter photos and the hero clip are described by their `caption`, so the image itself is hidden from screen readers (otherwise it would be read twice). Every chart needs a `description` in `visualizations.ts`: it's the "Text description" under the chart. Team photos read "Portrait of <name>".
- **Contrast:** text on the paper cards and on the dark page is 4.5:1 or more. Over photos, see *Chapter photos* above.
- **Checking:** run the [WAVE browser extension](https://wave.webaim.org/extension/) on each page after a change. WAVE's website (wave.webaim.org/report) can't check this site: it loads the page from its own address, where the site's router shows a blank page, so it reports no errors on an empty page.

