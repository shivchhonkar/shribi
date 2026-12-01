import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

/**
 * Building blocks for the agency-style layout used on the home, about, services and contact pages.
 * Photos marked unsplash(...) are free Unsplash photos (Unsplash License: free for commercial use,
 * no attribution required), loaded from Unsplash's CDN.
 */
export const unsplash = (id: string, width: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`

export const processSteps = [
  {
    step: '01',
    title: 'Discover & plan',
    text: 'We learn how your business works, agree on goals and scope, and set realistic timelines and milestones.',
  },
  {
    step: '02',
    title: 'Design',
    text: 'Screens, user flows and architecture are designed and reviewed with you before development begins.',
  },
  {
    step: '03',
    title: 'Develop & test',
    text: 'Agile sprints with measurable milestones, regular demos and security built in from the start.',
  },
  {
    step: '04',
    title: 'Launch & support',
    text: 'We deploy, train your team and stay on with responsive, SLA-backed maintenance after launch.',
  },
]

export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow${light ? ' eyebrow--light' : ''}`}>{children}</p>
}

export function Sparkle({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 0c1.6 9.6 10.4 18.4 20 20-9.6 1.6-18.4 10.4-20 20-1.6-9.6-10.4-18.4-20-20C9.6 18.4 18.4 9.6 20 0z" />
    </svg>
  )
}

export function HireBadge({ id, href = '/contact/', label = 'HIRE US' }: { id: string; href?: string; label?: string }) {
  const text = `${label} • `.repeat(4)
  return (
    <Link href={href} className="hv-badge" aria-label="Hire us — talk to our team">
      <svg className="hv-badge-ring" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path id={id} d="M60 60m-42 0a42 42 0 1 1 84 0a42 42 0 1 1 -84 0" />
        </defs>
        <text>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <span className="hv-badge-core">
        <Arrow />
      </span>
    </Link>
  )
}

type BannerPhoto = { src: string; alt: string; position?: string }

/** Inner-page hero: breadcrumb, eyebrow, title, lead, actions and a two-photo collage with the badge. */
export function PageBanner({
  id,
  crumb,
  eyebrow,
  title,
  lead,
  actions,
  photos,
}: {
  id: string
  crumb: string
  eyebrow: string
  title: ReactNode
  lead: ReactNode
  actions?: ReactNode
  photos: [BannerPhoto, BannerPhoto]
}) {
  return (
    <section className="hv-hero hv-banner" id={id}>
      <div className="container hv-hero-grid">
        <div className="hv-hero-copy">
          <nav className="hv-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{crumb}</span>
          </nav>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          <p className="hv-lead">{lead}</p>
          {actions ? <div className="hv-hero-actions">{actions}</div> : null}
        </div>
        <div className="hv-banner-media">
          <span className="hv-dots hv-dots--top" aria-hidden="true" />
          <figure className="hv-tile hv-banner-tile hv-banner-tile--main">
            <Image src={photos[0].src} alt={photos[0].alt} fill sizes="(max-width: 900px) 90vw, 420px" priority style={{ objectPosition: photos[0].position || 'center' }} />
          </figure>
          <figure className="hv-tile hv-banner-tile hv-banner-tile--side">
            <Image src={photos[1].src} alt={photos[1].alt} fill sizes="(max-width: 900px) 50vw, 260px" priority style={{ objectPosition: photos[1].position || 'center' }} />
          </figure>
          <HireBadge id={`${id}-badge`} />
          <Sparkle className="hv-sparkle hv-sparkle--lg" />
          <Sparkle className="hv-sparkle hv-sparkle--sm" />
        </div>
      </div>
    </section>
  )
}

export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="hv-marquee" aria-hidden="true">
      <div className="hv-marquee-track">
        {[...items, ...items].map((item, i) => (
          <span key={`${item}-${i}`}>
            {item}
            <Sparkle className="hv-marquee-star" />
          </span>
        ))}
      </div>
    </div>
  )
}

export function ProcessSteps() {
  return (
    <ol className="hv-steps">
      {processSteps.map((item, i) => (
        <li key={item.step} className={`reveal ${i ? `reveal-delay${i > 1 ? `-${i}` : ''}` : ''}`.trim()}>
          <div className="hv-step">
            <span className="hv-step-num">{item.step}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

/** Navy call-to-action band with a photo behind it. */
export function CtaBand({
  eyebrow,
  title,
  text,
  image,
  children,
}: {
  eyebrow: string
  title: ReactNode
  text: ReactNode
  image: string
  children: ReactNode
}) {
  return (
    <section className="hv-section hv-cta-section">
      <div className="container">
        <div className="hv-cta reveal">
          <Image src={image} alt="" fill sizes="(max-width: 1200px) 92vw, 1120px" className="hv-cta-bg" />
          <div className="hv-cta-copy">
            <Eyebrow light>{eyebrow}</Eyebrow>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="hv-cta-actions">{children}</div>
        </div>
      </div>
    </section>
  )
}
