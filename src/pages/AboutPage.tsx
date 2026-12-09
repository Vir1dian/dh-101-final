import { Fragment } from 'react'
import { Link, useParams } from 'react-router'
import { MarkdownCards } from '../components/Markdown'
import MemberCard from '../components/MemberCard'
import { aboutPage, aboutPath, teamCardsIn } from '../content/pages'
import { site } from '../content/site'
import { team } from '../content/team'
import { pageTitle } from '../lib/site-url'
import NotFoundPage from './NotFoundPage'
import './pages.css'

/** About, one section per page: /about (The Team), /about/<slug> (see `sections` in pages.ts). */
export default function AboutPage() {
  const { section: slug = '' } = useParams()
  const sections = aboutPage.sections ?? []
  const index = sections.findIndex((section) => section.slug === slug)
  if (index === -1 && (sections.length > 0 || slug)) return <NotFoundPage />
  const section = sections[index]

  const members = (
    <ul className="members">
      {team.map((member) => (
        <li key={member.name}>
          <MemberCard member={member} />
        </li>
      ))}
    </ul>
  )

  return (
    <div className="page">
      <title>{pageTitle(section?.slug ? `${section.label} · ${aboutPage.title}` : aboutPage.title, site.title)}</title>
      <h1 className="visually-hidden">{aboutPage.title}</h1>
      {section && (
        // the sections again, for phones (where the slip under the About tab stays hidden) and anyone
        // who'd rather not hover
        <nav className="breadcrumb" aria-label="About sections">
          {sections.map((item, i) => (
            <Fragment key={item.slug}>
              {i > 0 && <span aria-hidden="true"> · </span>}
              {i === index ? (
                <span aria-current="page">{item.label}</span>
              ) : (
                <Link to={aboutPath(item.slug)}>{item.label}</Link>
              )}
            </Fragment>
          ))}
        </nav>
      )}
      <MarkdownCards
        source={aboutPage.body}
        cards={aboutPage.cards}
        inside={{ [teamCardsIn]: members }}
        only={section?.cards}
      />
    </div>
  )
}
