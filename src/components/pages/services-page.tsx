import Image from 'next/image'
import Link from 'next/link'

import TechStack from '@/components/home/tech-stack'
import CitiesSection from '@/components/shared/cities-section'
import { Arrow, CtaBand, Eyebrow, Marquee, PageBanner, ProcessSteps, unsplash } from '@/components/shared/v2'
import { coreServices, serviceIndustries } from '@/lib/content'
import { serviceLandingPages } from '@/lib/service-landing-content'
import { IndustryIcon } from '@/lib/industry-icons'
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_TEL } from '@/lib/site'

const whyPartnerItems = [
  {
    icon: <path d="M3 21h18M5 21V7l7-4 7 4v14" />,
    title: 'Business-focused solutions',
    text: 'We build solutions that solve real business challenges.',
    delay: '',
  },
  {
    icon: (
      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    ),
    title: 'Scalable & secure platforms',
    text: 'Future-ready architecture with security at the core.',
    delay: 'reveal-delay',
  },
  {
    icon: <path d="M13 10V3L4 14h7v7l9-11h-7z" />,
    title: 'Agile development approach',
    text: 'Flexible processes for faster delivery and adaptation.',
    delay: 'reveal-delay-2',
  },
  {
    icon: (
      <>
        <path d="M3 18v-6a9 9 0 0118 0v6" />
        <path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3v5zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3v5z" />
      </>
    ),
    title: 'Reliable support & maintenance',
    text: "We're with you at every step of your digital journey.",
    delay: 'reveal-delay-3',
  },
]

const serviceImages: Record<string, { src: string; alt: string }> = {
  '/website-development-services/': { src: unsplash('1499951360447-b19be8fe80f5', 1000), alt: 'A laptop and desktop set up for website design' },
  '/mobile-app-development-services/': { src: unsplash('1512941937669-90a1b58e7e9c', 1000), alt: 'A smartphone showing mobile apps' },
  '/billing-and-inventory-management-software/': { src: '/assets/thumbnails/billint-thumbnail.webp', alt: 'Billint billing and inventory dashboard' },
  '/school-erp/': { src: '/assets/thumbnails/edufy-shribi.webp', alt: 'Shribi Edufy school ERP dashboard' },
  '/real-estate-website-development/': { src: '/assets/thumbnails/zamiwala-thumbnail.webp', alt: 'Zamiwala real estate platform' },
  '/ai-automation-and-integration/': { src: unsplash('1677442135703-1787eea5ce01', 1000), alt: 'An illustration of artificial intelligence on a circuit board' },
}

const marqueeItems = coreServices.map((service) => service.title)

export default function ServicesPageContent() {
  return (
    <div className="hv">
      <PageBanner
        id="services-hero"
        crumb="Services"
        eyebrow="Our Services"
        title={
          <>
            Software solutions built for <span className="hv-accent">your business</span>
          </>
        }
        lead="We design, develop and deliver smart, secure and scalable software solutions that streamline operations, improve performance and accelerate growth."
        actions={
          <>
            <a href="#core-services" className="btn btn-primary btn-arrow">
              Explore Services <Arrow />
            </a>
            <Link href="/contact/" className="hv-text-link">
              Talk to an Expert
            </Link>
          </>
        }
        photos={[
          { src: unsplash('1607799279861-4dd421887fb3', 900), alt: 'A laptop screen showing application code', position: '40% center' },
          { src: unsplash('1517245386807-bb43f82c33c4', 700), alt: 'A project discussion around a laptop' },
        ]}
      />

      <Marquee items={marqueeItems} />

      {/* Core services as alternating rows */}
      <section className="hv-section hv-rows" id="core-services">
        <div className="container">
          <div className="hv-head hv-head--center reveal">
            <Eyebrow>What We Do</Eyebrow>
            <h2>Our Core Services</h2>
            <p>End-to-end solutions tailored to your business needs.</p>
          </div>
          <div className="hv-row-list">
            {coreServices.map((service, i) => {
              const image = serviceImages[service.href] || { src: '/assets/services.webp', alt: '' }
              return (
                <article key={service.title} className={`hv-row${i % 2 ? ' hv-row--flip' : ''}`}>
                  <figure className="hv-row-media reveal">
                    <Image src={image.src} alt={image.alt} fill sizes="(max-width: 900px) 90vw, 540px" />
                    <span className="hv-row-num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </figure>
                  <div className="hv-row-copy reveal reveal-delay">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul className="hv-checks">
                      {service.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    <Link href={service.href} className="btn btn-primary btn-arrow">
                      {service.linkLabel} <Arrow />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why partner */}
      <section className="hv-section hv-services hv-why-partner" id="why-partner">
        <div className="container hv-split">
          <div className="reveal">
            <Eyebrow light>Why Partner With Shribi</Eyebrow>
            <h2>Driving value for your business</h2>
            <div className="hv-dark-list">
              {whyPartnerItems.map((item) => (
                <article key={item.title} className="hv-dark-item">
                  <span className="hv-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      {item.icon}
                    </svg>
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="hv-split-media reveal reveal-delay">
            <figure className="hv-photo">
              <Image src={unsplash('1629904853893-c2c8981a1dc5', 900)} alt="Developers reviewing code together" fill sizes="(max-width: 900px) 90vw, 520px" />
            </figure>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="hv-section hv-process" id="process">
        <div className="container">
          <div className="hv-head hv-head--center reveal">
            <Eyebrow>Our Process</Eyebrow>
            <h2>Step-by-step from idea to launch</h2>
            <p>A clear, predictable way of working — so you always know what happens next.</p>
          </div>
          <ProcessSteps />
        </div>
      </section>

      {/* Industries */}
      <section className="hv-section hv-industries hv-industries--soft" id="industries">
        <div className="container">
          <div className="hv-head hv-head--center reveal">
            <Eyebrow>Industries We Serve</Eyebrow>
            <h2>Industries We Serve with Our Technical Expertise</h2>
          </div>
          <div className="hv-industry-grid">
            {serviceIndustries.map((name) => (
              <div key={name} className="reveal">
                <article className="hv-industry">
                  <span className="hv-icon">
                    <IndustryIcon name={name} />
                  </span>
                  <h3>{name}</h3>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focused pages */}
      <section className="hv-section" id="service-pages">
        <div className="container">
          <div className="hv-head hv-head--center reveal">
            <Eyebrow>Explore Further</Eyebrow>
            <h2>Focused service pages</h2>
          </div>
          <ul className="hv-link-grid reveal">
            <li>
              <Link href="/shribi-talent/">
                Shribi Talent <Arrow />
              </Link>
            </li>
            <li>
              <Link href="/shribi-workshop-in-college/">
                College Workshops <Arrow />
              </Link>
            </li>
            {serviceLandingPages
              .filter((page) => !page.slug.includes('-company-in-'))
              .map((page) => (
                <li key={page.slug}>
                  <Link href={page.path}>
                    {page.navLabel} <Arrow />
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <CitiesSection />

      <TechStack />

      <CtaBand
        eyebrow="Have a Project in Mind?"
        title="Let's build something amazing together"
        text="Share your idea and our team will get back to you to turn it into reality."
        image={unsplash('1497366754035-f200968a6e72', 1400)}
      >
        <a href={`mailto:${CONTACT_EMAIL}`} className="hv-cta-link">
          {CONTACT_EMAIL}
        </a>
        <a href={`tel:${CONTACT_PHONE_TEL}`} className="hv-cta-link">
          {CONTACT_PHONE}
        </a>
        <Link href="/contact/" className="hv-pill-light btn-arrow">
          Get in Touch <Arrow />
        </Link>
      </CtaBand>
    </div>
  )
}
