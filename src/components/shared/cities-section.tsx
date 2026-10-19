import Link from 'next/link'

import { getLocationLandingGroups } from '@/lib/service-landing-content'

function cityServiceLabel(slug: string) {
  if (slug.startsWith('website-')) return 'Website'
  if (slug.startsWith('software-')) return 'Software'
  if (slug.startsWith('mobile-')) return 'Mobile app'
  return slug
}

export default function CitiesSection() {
  return (
    <section className="section section-light" id="locations">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">Cities</span>
          <h2>Major city in India we serve</h2>
          <p>
            We are based in Mathura, and provide local site visit and software development services in major Indian cities.
          </p>
        </div>
        <div className="location-city-grid">
          {getLocationLandingGroups().map((city) => (
            <article key={city.slug} className="location-city-card reveal">
              <span className="location-city-card__pin" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M12 21s7-5.4 7-11a7 7 0 10-14 0c0 5.6 7 11 7 11z" />
                  <circle cx="12" cy="10" r="2.25" />
                </svg>
              </span>
              <h3>{city.name}</h3>
              <p>{city.state}</p>
              <ul>
                {city.pages.map((page) => (
                  <li key={page.slug}>
                    <Link href={page.path}>{cityServiceLabel(page.slug)}</Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
