'use client'

import Link from 'next/link'
import Image from 'next/image'

import {
  resourcesLinks,
  servicesLinks,
  solutionsLinks,
} from '@/lib/navigation'
import { SocialIcon } from '@/components/layout/social-icons'
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_TEL,
  SOCIAL_LINKS,
  WHATSAPP_PHONE,
  WHATSAPP_URL,
} from '@/lib/site'
import type { PageKey } from '@/lib/site'

function ChevronDown() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

function navClass(activePage: PageKey, page: PageKey) {
  return activePage === page ? 'nav-active' : undefined
}

function isSolutionsPage(activePage: PageKey) {
  return activePage === 'school-erp' || activePage === 'billint'
}

export default function Header({ activePage }: { activePage: PageKey }) {
  return (
    <header className="header" id="header">
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-contacts">
            <a href={`tel:${CONTACT_PHONE_TEL}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.11 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              {CONTACT_PHONE}
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 7l-10 6L2 7" />
              </svg>
              {CONTACT_EMAIL}
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
              </svg>
              WhatsApp {WHATSAPP_PHONE}
            </a>
          </div>
          <div className="topbar-social" aria-label="Social media">
            {SOCIAL_LINKS.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
                <SocialIcon name={link.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <nav className="nav container">
        <Link href="/" className="brand">
          <Image
            src="/assets/shribi-logo.png"
            alt="Shribi"
            className="brand-logo"
            width={40}
            height={40}
          />
          <span className="brand-name">shribi</span>
        </Link>
        <button
          className="nav-toggle"
          id="navToggle"
          type="button"
          aria-label="Open menu"
          aria-expanded="false"
        >
          <span />
          <span />
          <span />
        </button>
        <ul className="nav-links" id="navLinks">
          <li>
            <Link href="/" className={navClass(activePage, 'home')}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/about-us/" className={navClass(activePage, 'about')}>
              About Us
            </Link>
          </li>
          <li className="nav-item nav-item--has-menu">
            <button
              type="button"
              className={`nav-menu-btn${activePage === 'services' ? ' nav-active' : ''}`}
              aria-haspopup="true"
              aria-current={activePage === 'services' ? 'page' : undefined}
            >
              Services
              <ChevronDown />
            </button>
            <ul className="nav-submenu nav-submenu--wide">
              {servicesLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </li>
          <li className="nav-item nav-item--has-menu">
            <button
              type="button"
              className={`nav-menu-btn${isSolutionsPage(activePage) ? ' nav-active' : ''}`}
              aria-haspopup="true"
              aria-current={isSolutionsPage(activePage) ? 'page' : undefined}
            >
              Solutions
              <ChevronDown />
            </button>
            <ul className="nav-submenu nav-submenu--wide">
              {solutionsLinks.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href}>{link.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </li>
          
          {/* <li className="nav-item nav-item--has-menu">
            <button
              type="button"
              className={`nav-menu-btn${activePage === 'services' ? ' nav-active' : ''}`}
              aria-haspopup="true"
              aria-current={activePage === 'services' ? 'page' : undefined}
            >
              Services
              <ChevronDown />
            </button>
            <ul className="nav-submenu">
              {/* {servicesLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))} 
              <li>
                <Link href="/services/">Services</Link>
              </li>
            </ul>
          </li> */}
          {/* <li>
            <Link href="/#industries">Industries</Link>
          </li> */}
          {/* <li className="nav-item nav-item--has-menu">
            <button type="button" className="nav-menu-btn" aria-haspopup="true">
              Resources
              <ChevronDown />
            </button>
            <ul className="nav-submenu">
              {resourcesLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </li> */}
          <li>
            <Link href="/contact/" className={`nav-cta${activePage === 'contact' ? ' nav-active' : ''}`}>
              Get in Touch
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
