import Image from 'next/image'
import type { ReactNode } from 'react'

import ContactForm from '@/components/forms/contact-form'
import { Arrow, Eyebrow, PageBanner, unsplash } from '@/components/shared/v2'
import { offices } from '@/lib/content'
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_TEL,
  GOOGLE_BUSINESS_LABEL,
  GOOGLE_BUSINESS_URL,
  WHATSAPP_PHONE,
  WHATSAPP_URL,
} from '@/lib/site'

function ContactDetail({
  label,
  href,
  icon,
  children,
  external = false,
}: {
  label: string
  href?: string
  icon: ReactNode
  children: ReactNode
  external?: boolean
}) {
  const className = 'hv-contact-card'
  const body = (
    <>
      <span className="hv-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="hv-contact-card-copy">
        <span className="hv-contact-card-label">{label}</span>
        <span className="hv-contact-card-value">{children}</span>
      </span>
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        className={className}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {body}
      </a>
    )
  }

  return <div className={className}>{body}</div>
}

function googleMapsEmbed(query: string) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`
}

function googleMapsDirections(query: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`
}

function OfficeMap({ name, query }: { name: string; query: string }) {
  return (
    <div className="office-card__map">
      <iframe
        title={`${name} on Google Maps`}
        src={googleMapsEmbed(query)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  )
}

const nextSteps = [
  { title: 'We reply within one business day', text: 'Your message reaches the same team that answers email, phone and WhatsApp.' },
  { title: 'A short discovery call', text: 'We talk through your goals, timelines and what you already have in place.' },
  { title: 'A clear proposal', text: 'You get a recommended approach with scope, milestones and an estimate.' },
]

export default function ContactPageContent({
  defaultSubject,
  defaultMessage,
}: {
  defaultSubject?: string
  defaultMessage?: string
}) {
  return (
    <div className="hv">
      <PageBanner
        id="contact-hero"
        crumb="Contact"
        eyebrow="Contact Us"
        title={
          <>
            Tell us what you want to <span className="hv-accent">build</span>
          </>
        }
        lead="Share a few details and we reply within one business day. Prefer a call or WhatsApp? Use the contacts below the form."
        actions={
          <>
            <a href="#message" className="btn btn-primary btn-arrow">
              Send a message <Arrow />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hv-text-link">
              Chat on WhatsApp
            </a>
          </>
        }
        photos={[
          { src: unsplash('1766066014237-00645c74e9c6', 900), alt: 'A smiling support specialist wearing a headset', position: '70% center' },
          { src: unsplash('1659356874404-934e567df530', 700), alt: 'Two people looking at a laptop together' },
        ]}
      />

      {/* Direct contacts */}
      <section className="hv-section hv-contact-direct" id="reach-us">
        <div className="container">
          <div className="hv-head hv-head--center reveal">
            <Eyebrow>Get in Touch</Eyebrow>
            <h2>Reach the team directly</h2>
            <p>
              Email, phone, and WhatsApp all come to the same team. Office hours are Monday to Saturday, 9:00 AM – 7:00
              PM IST.
            </p>
          </div>
          <div className="hv-contact-cards reveal">
            <ContactDetail
              label="Email"
              href={`mailto:${CONTACT_EMAIL}`}
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              }
            >
              {CONTACT_EMAIL}
            </ContactDetail>
            <ContactDetail
              label="Phone"
              href={`tel:${CONTACT_PHONE_TEL}`}
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              }
            >
              {CONTACT_PHONE}
            </ContactDetail>
            <ContactDetail
              label="WhatsApp"
              href={WHATSAPP_URL}
              external
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
                </svg>
              }
            >
              {WHATSAPP_PHONE}
            </ContactDetail>
            <ContactDetail
              label="Google"
              href={GOOGLE_BUSINESS_URL}
              external
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              }
            >
              {GOOGLE_BUSINESS_LABEL}
            </ContactDetail>
            <ContactDetail
              label="Hours"
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              }
            >
              Mon – Sat: 9:00 AM – 7:00 PM IST
            </ContactDetail>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="hv-section hv-services hv-contact-form" id="message">
        <div className="container hv-form-grid">
          <aside className="hv-form-aside reveal">
            <figure className="hv-photo hv-form-photo">
              <Image src={unsplash('1712159018726-4564d92f3ec2', 800)} alt="A Shribi team member ready to help" fill sizes="(max-width: 900px) 90vw, 440px" />
            </figure>
            <Eyebrow light>What Happens Next</Eyebrow>
            <h2>From message to plan</h2>
            <ol className="hv-next">
              {nextSteps.map((step, i) => (
                <li key={step.title}>
                  <span>{i + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
          <div className="contact-form-panel hv-form-panel reveal reveal-delay">
            <div className="contact-form-panel__head">
              <h2>Send a message</h2>
              <p>Required fields are marked. We reply within one business day.</p>
            </div>
            <ContactForm
              showPhone
              showSubject={false}
              submitLabel="Send message"
              phonePlaceholder="Your phone number"
              defaultSubject={defaultSubject}
              defaultMessage={defaultMessage}
            />
          </div>
        </div>
      </section>

      {/* Office */}
      <section className="hv-section hv-office" id="offices">
        <div className="container">
          <div className="hv-head hv-head--center reveal">
            <Eyebrow>Our Office</Eyebrow>
            <h2>Offices</h2>
            <p>Visit our Mathura office, or get directions from Google Maps.</p>
          </div>
          <div className="hv-office-grid reveal">
            {offices.map((office) => (
              <article key={office.name} className="hv-office-card">
                <span className="hv-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </span>
                <h3>{office.name}</h3>
                <p>{office.address}</p>
                <p className="hv-office-meta">Mon – Sat: 9:00 AM – 7:00 PM IST</p>
                <a href={googleMapsDirections(office.mapsQuery)} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-arrow">
                  Get directions <Arrow />
                </a>
              </article>
            ))}
            <div className="hv-office-map">
              <iframe
                title="Shribi Technologies on Google Maps"
                src={googleMapsEmbed(offices[0].mapsQuery)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
