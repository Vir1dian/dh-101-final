// Every chart, map and embed on the site, in one place. Put one on a page by
// typing its id on its own line in the Google Doc / Markdown:
//
//   [[viz:refugee-declines-map]]
//
// While `embedUrl` is empty, a placeholder box shows where it will go.
// `caption`, `description` (screen-reader text) and `credit` are required, so
// the build fails if one is missing.

import type { Visualization } from './types'

export const visualizations: Visualization[] = [
  // Digital Method 1 (Analysis → Admissions by State)
  {
    id: 'refugee-declines-map',
    title: 'Drop in refugee arrivals per million residents, FY2013–16 vs. FY2018–19',
    kind: 'tableau',
    embedUrl: 'https://public.tableau.com/views/DH1017_1/DeclinesMapped?:showVizHome=no&:embed=true',
    link: 'https://public.tableau.com/app/profile/gavin.torrecampo/viz/DH1017_1/DeclinesMapped',
    aspectRatio: '16 / 10',
    caption:
      'Measured against population, yearly refugee arrivals fell most in the Northern Plains and Mountain West, led by North Dakota (509 fewer per million residents), Nebraska (420) and South Dakota (384). Hover over a state for its before and after averages.',
    description:
      'Map of the lower 48 states shaded in five steps of purple by how many fewer refugees per million residents arrived each year in FY2018–2019 than in FY2013–2016. The darkest states are North Dakota, Nebraska, South Dakota, Idaho, Vermont and Arizona; Texas and California fall in the middle; Wyoming shows zero because it has no refugee resettlement program.',
    credit: 'Data: DHS Office of Homeland Security Statistics. Map: Gavin Torrecampo, Tableau Public.',
  },
  // Digital Method 2 (Analysis → Introduction)
  // Jai's TimelineJS timeline (Dec 4), replacing his Tableau dashboard. Its events come from his
  // published Google Sheet, so his edits there show up here without a site change. The URL is the
  // `src` from Knight Lab's embed code with `height=650` changed to `height=100%25`, so the
  // timeline fills the frame; `height: 650` sets the frame instead.
  {
    id: 'policy-timeline',
    title: 'Timeline of U.S. immigration and refugee policy, 2012–2023',
    kind: 'iframe',
    embedUrl:
      'https://cdn.knightlab.com/libs/timeline3/latest/embed/index.html?source=v2%3A2PACX-1vS1ZkMKidc4NbeqdLgmYCOSNmmXBOxFHAlC_L8V3kwmZqL97TprBaMwEv1-phC7OKHIaWtsHBY-4Ye_&font=Default&lang=en&initial_zoom=2&width=100%25&height=100%25',
    // The same page on its own, filling the reader's window.
    link: 'https://cdn.knightlab.com/libs/timeline3/latest/embed/index.html?source=v2%3A2PACX-1vS1ZkMKidc4NbeqdLgmYCOSNmmXBOxFHAlC_L8V3kwmZqL97TprBaMwEv1-phC7OKHIaWtsHBY-4Ye_&font=Default&lang=en&initial_zoom=2&width=100%25&height=100%25',
    height: 650,
    caption:
      '50 events from 2012 to 2023, most of them from 2017 on: refugee ceilings, travel bans, state resettlement decisions, COVID-era border policy and the Biden administration’s reversals. Move through the slides with the arrows or by clicking an event in the strip along the bottom; each slide names its sources.',
    description:
      'Interactive timeline in two parts: one slide at a time on top, with previous and next arrows, and a zoomable strip of event markers along the bottom, in rows for the Obama, Trump and Biden administrations, under shaded bands for each. Each slide gives a date, a headline, a short description, the research questions it relates to and its sources. A week after the January 2017 inauguration, the first travel ban suspended refugee admissions for 120 days, and the refugee ceiling then fell each fall: 45,000 for FY2018, 30,000 for FY2019, 18,000 for FY2020 and 15,000 for FY2021. A September 2019 order let states and counties refuse refugee resettlement; a court blocked it in January 2020 and Biden revoked it in February 2021. Title 42 expulsions run from March 2020 to May 2023. After 2021 the events turn to reversals and new pathways, including a FY2022 ceiling of 125,000 and parole programs for Venezuelans, Cubans, Haitians and Nicaraguans.',
    credit: 'Sources: named on each slide. Timeline: Jai Binning, TimelineJS.',
  },
  // Digital Method 3 (Analysis → Administrations and COVID-19)
  {
    id: 'refugees-asylees-by-administration',
    title: 'Refugee and asylee admissions by administration, FY2013–2024',
    kind: 'tableau',
    embedUrl: 'https://public.tableau.com/views/LineGraphDH101/Dashboard2?:showVizHome=no&:embed=true',
    link: 'https://public.tableau.com/app/profile/jai.binning/viz/LineGraphDH101/Dashboard2',
    // A dashboard set to Automatic size (checked Dec 6), so it fills its box like a single sheet:
    // 16:10, the same shape and width as Melvin's chart below it. Below a ~800 px wide card
    // (16:10 → under ~500 px tall), Tableau swaps in its phone layout, as for Kevin's map.
    aspectRatio: '16 / 10',
    caption:
      'Refugee admissions peaked at 85,020 in 2016 and fell to 22,390 by 2018, while asylum grants rose to 45,580 in 2019. Both reached their lowest points in 2021 and their highest in 2024.',
    description:
      'Line chart of yearly refugee admissions (orange) and asylum grants (blue), FY2013–2024, with shaded bands for the Obama, Trump and Biden administrations and a note marking the 2020 COVID-19 shutdowns. The refugee line falls sharply after 2016 while the asylee line rises until 2019; both drop to their lows in 2021 and climb to their highs in 2024.',
    credit: 'Data: DHS Office of Homeland Security Statistics. Chart: Jai Binning, Tableau Public.',
  },
  // Digital Method 4 (Analysis → Administrations and COVID-19). Melvin's fixed workbook
  // "AsylumCasesStackedBar" (the "FIXED:" link in his Doc tab; teal/purple, 2013–2022, last published
  // Dec 6), since Dec 8. It replaced the Nov 19 workbook "AsylumCasesStackedBarChart". Values in the
  // caption and description read off the chart (defensive: ~18,800 in 2019, ~22,200 in 2022).
  {
    id: 'affirmative-vs-defensive-asylum',
    title: 'Affirmative and defensive asylum grants by year',
    kind: 'tableau',
    embedUrl:
      'https://public.tableau.com/views/AsylumCasesStackedBar/AsluymCasesStackedBar?:showVizHome=no&:embed=true',
    link: 'https://public.tableau.com/app/profile/melvin.tam1944/viz/AsylumCasesStackedBar/AsluymCasesStackedBar',
    aspectRatio: '16 / 10',
    caption:
      'Asylum grants climbed after 2017 and peaked in 2019. After a low in 2021, defensive grants reached their highest in 2022, the one year they outnumber affirmative grants.',
    description:
      'Stacked bar chart of asylum grants per year, 2013–2022, each bar split into affirmative (teal) and defensive (purple) grants. Totals stay fairly steady from 2013 to 2016, between about 20,000 and 26,000, then rise after 2017 to a peak of about 45,000 in 2019. They fall to about 16,000 in 2021 and climb to about 35,000 in 2022, when defensive grants are higher than in any other year and outnumber affirmative ones. A slider lets you choose which years to show.',
    credit: 'Data: DHS Office of Homeland Security Statistics. Chart: Melvin Tam, Tableau Public.',
  },
  // Animated map (Analysis → Admissions by State). Replaces Jai's bar chart (Digital Method 5).
  // Kevin's Dec 4 version, workbook "(ANIMATED MAP)Refugee Totals by Year (2013-2024)": a filled
  // map (states shaded in six steps by that year's arrivals, one hue per administration), lower 48
  // with Alaska and Hawaii insets, set to Automatic, opens on Biden 2024 (republished Dec 8, 4:26 pm,
  // with the title typo fixed). It replaced his Dec 1
  // circle map (MapRefugeeTotalsbyStateandYear2013-2024) because his Dec 8 text describes shading.
  // Still asked of Kevin: "arrivals" in the title, start on Obama 2013, colours by administration.
  // Below a ~800 px wide card (16:10 → under ~500 px tall), Tableau swaps in its phone layout.
  {
    id: 'refugee-arrivals-by-year-map',
    title: 'Refugee arrivals by state each year, FY2013–2024',
    kind: 'tableau',
    embedUrl:
      'https://public.tableau.com/views/ANIMATEDMAPRefugeeTotalsbyYear2013-2024/Dashboard1?:showVizHome=no&:embed=true',
    link: 'https://public.tableau.com/app/profile/kevin.blake5347/viz/ANIMATEDMAPRefugeeTotalsbyYear2013-2024/Dashboard1',
    aspectRatio: '16 / 10',
    caption:
      'Each state is shaded by its refugee arrivals that year, in the color of the administration in office: the darker the state, the more arrivals. Most states turn lighter under Trump, are lightest in 2020–2021, and darken again by 2024. Use the year menu, the arrows or the play button to step through the years.',
    description:
      'Animated map of the lower 48 states, with insets for Alaska and Hawaii. Each state is filled in one of six shades for that year’s refugee arrivals (under 100, 100–500, 500–750, 750–1,000, 1,000–5,000 and over 5,000), in a separate color for each administration: teal for Obama (2013–2016), red for Trump (2017–2020) and blue for Biden (2021–2024). A year menu, arrows and a play button step through the years; the map opens on 2024. Under Obama most states are mid to dark, with Texas and California the darkest. Under Trump the shades lighten; by 2020 only a few states, such as California, Texas, Washington and New York, stand out in darker red. 2021 is the lightest year, and by 2024 most states are mid-blue again, with California, Texas and New York the darkest. Texas, for example, had 7,470 arrivals in 2013 and 9,750 in 2024.',
    credit: 'Data: DHS Office of Homeland Security Statistics. Map: Kevin Blake, Tableau Public.',
  },
  // Research question 2 (Analysis → Political Leaning). Kevin's chart, published Dec 3 and
  // republished Dec 8, 3:16 pm (Massachusetts and Oklahoma replaced Illinois and Pennsylvania): a
  // single worksheet, so it fills its box at any width. Its measure is "New Arrivals Per Million";
  // check with Kevin whether that's refugee arrivals or lawful-permanent-resident new arrivals, and
  // update the caption and description if he switches it.
  {
    id: 'admissions-vs-partisan-lean',
    title: 'New arrivals per million residents, Democratic- vs Republican-leaning states, 2013–2024',
    kind: 'tableau',
    embedUrl: 'https://public.tableau.com/views/Book1_17951976682050/Sheet1?:showVizHome=no&:embed=true',
    link: 'https://public.tableau.com/app/profile/kevin.blake5347/viz/Book1_17951976682050/Sheet1',
    aspectRatio: '16 / 10',
    caption:
      'Each line is one state: blue for four Democratic-leaning states (California, Massachusetts, New Jersey, New York), red for four Republican-leaning states (Florida, Ohio, Oklahoma, Texas). Every line falls sharply in 2020–2021 and recovers in 2022–2024. The Democratic-leaning states mostly sit higher, though Florida rises above California and Massachusetts in 2022 and 2023.',
    description:
      'Line chart of new arrivals per million residents from 2013 to 2024, one line per state, labeled at the right end (Massachusetts’s label is hidden where its line ends beside California’s and Florida’s). Blue lines: New York is highest throughout (peaking at 5,121 in 2016), then New Jersey, with California and Massachusetts close together below them. Red lines, from highest: Florida (2,495 in 2016, and its high of 3,030 in 2023), Texas (1,940 in 2016), then Ohio and Oklahoma, which stay under 1,000 every year. Each line climbs to a high in 2016 or 2017, falls to its low in 2020–2021 and rebounds in 2022–2024.',
    credit: 'Data: DHS Office of Homeland Security Statistics. Chart: Kevin Blake, Tableau Public.',
  },
]
