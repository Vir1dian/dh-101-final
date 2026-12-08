import type { ReactNode } from 'react'
import type { Member } from '../content/types'
import { LinkIcon, LinkedInIcon } from './icons'
import Watermark from './Watermark'
import './MemberCard.css'

const PLACEHOLDER = 'content here'

type Contact = NonNullable<Member['contact']>[number]

/** linkedin.com, with or without www. (or a country prefix like ca.) */
function isLinkedIn(href: string) {
  try {
    return /(^|\.)linkedin\.com$/i.test(new URL(href).hostname)
  } catch {
    return false
  }
}

/** The short name beside the link icon: the entry's `label`, else the site's address. */
function shortName({ href, label }: Contact) {
  if (label) return label
  if (href.startsWith('mailto:')) return 'Email'
  try {
    return new URL(href).hostname.replace(/^www\./, '')
  } catch {
    return href
  }
}

/**
 * A LinkedIn link is LinkedIn's logo on its own; any other link is a link icon and a short name.
 * Screen readers hear whose link it is, e.g. "Gavin Torrecampo’s LinkedIn".
 */
function ContactLink({ link, name }: { link: Contact; name: string }) {
  if (isLinkedIn(link.href)) {
    return (
      <a className="contact contact--linkedin" href={link.href}>
        <LinkedInIcon className="contact__icon" />
        <span className="visually-hidden">{name}’s LinkedIn</span>
      </a>
    )
  }
  return (
    <a className="contact" href={link.href}>
      <LinkIcon className="contact__icon" />
      <span className="visually-hidden">{name}’s </span>
      {shortName(link)}
    </a>
  )
}

function Field({ label, children, variant }: { label: string; children?: ReactNode; variant?: 'name' | 'small' }) {
  const empty = children === undefined || children === '' || (Array.isArray(children) && children.length === 0)
  return (
    <div className={`field${variant ? ` field--${variant}` : ''}`}>
      <dt>{label}</dt>
      <dd>{empty ? <span className="field__placeholder">{PLACEHOLDER}</span> : children}</dd>
    </div>
  )
}

/** Passport-style team member card (Figma "Member Card"). */
export default function MemberCard({ member }: { member: Member }) {
  const links = member.contact?.map((link) => (
    <li key={link.href}>
      <ContactLink link={link} name={member.name} />
    </li>
  ))

  return (
    <article className="member" aria-label={member.name}>
      <Watermark className="member__watermark" />
      <div className="member__top">
        <div className="member__portrait">
          {member.photo && <img src={member.photo} alt={`Portrait of ${member.name}`} />}
        </div>
        <dl className="member__info">
          <Field label="Name" variant="name">
            {/* a heading, so screen readers can jump from one member to the next */}
            <h3 className="member__name">{member.name}</h3>
          </Field>
          <Field label="Major">{member.major}</Field>
          <Field label="Role">{member.role}</Field>
        </dl>
      </div>
      <dl className="member__bottom">
        <Field label="Details" variant="small">
          {member.details}
        </Field>
        <Field label="Contact" variant="small">
          {links && links.length > 0 ? <ul className="field__links">{links}</ul> : undefined}
        </Field>
      </dl>
    </article>
  )
}
