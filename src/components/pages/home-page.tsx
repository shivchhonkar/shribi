import Image from 'next/image'
import Link from 'next/link'

import ContactForm from '@/components/forms/contact-form'
import HeroBannerSlider from '@/components/home/hero-banner-slider'
import HeroStatsBar from '@/components/home/hero-stats-bar'
import TechStack from '@/components/home/tech-stack'
import TestimonialsSlider from '@/components/home/testimonials-slider'
import WhyMetricsPanel from '@/components/home/why-metrics-panel'
import { ContactLinks } from '@/components/shared/service-card'
import { coreServices, industries } from '@/lib/content'
import { IndustryIcon } from '@/lib/industry-icons'

const trustCards = [
  {
    title: 'From idea to launch',
    text: 'We handle strategy, design, development and deployment under one team, so you don\'t have to coordinate multiple vendors.',
    icon: (
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    ),
    delay: '',
  },
  {
    title: 'Secure by design',
    text: 'We consider security, access control and data protection while designing and developing your application, not as an afterthought.',
    icon: (
      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    ),
    delay: 'reveal-delay',
  },
  {
    title: 'Fast and reliable',
    text: 'We build responsive websites and applications that load quickly and work reliably across devices.',
    icon: <path d="M13 10V3L4 14h7v7l9-11h-7z" />,
    delay: 'reveal-delay-2',
  },
  {
    title: 'Ongoing support',
    text: 'To ensure high satisfaction, we provide responsive help when you need it, including onboarding, training and SLA-backed maintenance.',
    icon: (
      <>
        <path d="M3 18v-6a9 9 0 0118 0v6" />
        <path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3v5zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3v5z" />
      </>
    ),
    delay: 'reveal-delay-3',
  },
]

const testimonials = [
  {
    quote:
      'Edufy replaced three spreadsheets and a dozen WhatsApp groups. Parents see homework the same evening, and our office finally closes on time.',
    name: 'Meera Iyer',
    title: 'Principal, Greenwood Public School',
    product: 'Shribi Edufy',
    initials: 'MI',
  },
  {
    quote:
      'GST invoices, stock, and party ledgers used to live in different tools. Billint pulled it together — our team was live in a week, not a quarter.',
    name: 'Rajesh Malhotra',
    title: 'Director, Malhotra Traders',
    product: 'Billint',
    initials: 'RM',
  },
  {
    quote:
      'Zamiwala gave our agents a single place for listings and follow-ups. Site visits are booked from the app, and nothing slips through the cracks.',
    name: 'Ananya Kapoor',
    title: 'Founder, Skyline Estates',
    product: 'Zamiwala',
    initials: 'AK',
  },
  {
    quote:
      'We needed GST-ready billing across two warehouses. Shribi understood the workflow before writing a line of code — that is rare.',
    name: 'Vikram Shah',
    title: 'CFO, Shah Pharmaceuticals',
    product: 'Billint',
    initials: 'VS',
  },
  {
    quote:
      'Attendance, fees, and exam reports now live in one login. Teachers adopted it faster than any tool we have rolled out in ten years.',
    name: 'Fatima Khan',
    title: 'Academic Head, Crescent International',
    product: 'Shribi Edufy',
    initials: 'FK',
  },
  {
    quote:
      'Our brokers were still sharing PDFs on WhatsApp. Zamiwala made inventory searchable, and the admin dashboard keeps every listing honest.',
    name: 'Suresh Nair',
    title: 'Partner, Nair & Sons Realty',
    product: 'Zamiwala',
    initials: 'SN',
  },
  {
    quote:
      'From e-invoicing to batch pricing, Billint matches how a mid-size retailer actually works. Support answers before the day ends.',
    name: 'Priya Deshmukh',
    title: 'Operations Lead, Deshmukh Retail',
    product: 'Billint',
    initials: 'PD',
  },
  {
    quote:
      'Parents used to call the office for every homework query. Edufy cut those calls in half in the first term.',
    name: 'Arjun Reddy',
    title: 'Correspondent, Lakshya Vidyalaya',
    product: 'Shribi Edufy',
    initials: 'AR',
  },
  {
    quote:
      'Project pages, location filters, and a clean mobile flow — Zamiwala feels like a product team that has sat in a broker’s cabin.',
    name: 'Neha Banerjee',
    title: 'Principal Broker, Eastwind Properties',
    product: 'Zamiwala',
    initials: 'NB',
  },
  {
    quote:
      'We run three GSTINs. Switching businesses in Billint is a tap, and stock never gets mixed. That alone paid for the subscription.',
    name: 'Harpreet Singh',
    title: 'Owner, Singh Auto Spares',
    product: 'Billint',
    initials: 'HS',
  },
  {
    quote:
      'A Montessori cannot live on a heavy ERP. Edufy is light enough for our staff and complete enough for the board.',
    name: 'Kavya Rao',
    title: 'Administrator, Little Oak Montessori',
    product: 'Shribi Edufy',
    initials: 'KR',
  },
  {
    quote:
      'Shribi rebuilt our customer portal and the Android app as one programme. Delivery dates held, which is why we came back for phase two.',
    name: 'Omar Hassan',
    title: 'Director, Horizon Facilities',
    product: 'Custom software',
    initials: 'OH',
  },
  {
    quote:
      'Payroll and vendor bills used to collide at month-end. Billint’s party ledger gave finance a single source of truth.',
    name: 'Divya Menon',
    title: 'HR & Admin, Menon Logistics',
    product: 'Billint',
    initials: 'DM',
  },
  {
    quote:
      'Site visit logging used to live in a notebook. With Zamiwala, sales sees the pipeline before the morning huddle.',
    name: 'Rohan Joshi',
    title: 'Sales Head, Joshi Projects',
    product: 'Zamiwala',
    initials: 'RJ',
  },
  {
    quote:
      'We needed admissions, transport, and parent SMS without hiring an IT team. Shribi trained our clerks and stayed on the phone until it stuck.',
    name: 'Lakshmi Narayan',
    title: 'Trustee, Saraswati Vidya Mandir',
    product: 'Shribi Edufy',
    initials: 'LN',
  },
]

const products = [
  {
    href: '/billing-and-inventory-management-software/',
    label: 'Visit Billint',
    image: '/assets/thumbnails/billint-thumbnail.webp',
    alt: 'Billint dashboard',
    name: 'Billint - CRM & Billing Software',
    description:
      'Complete billing and invoice management for Indian businesses — GST invoices, inventory, parties, payments, and multi-business support.',
    features: ['GST billing & e-invoice', 'Inventory & batch pricing', 'Web + Android / iOS app'],
    link: 'View Billint →',
    delay: '',
  },
  {
    href: 'https://www.zamiwala.com',
    label: 'Visit Zamiwala',
    image: '/assets/thumbnails/zamiwala-thumbnail.webp',
    alt: 'Zamiwala platform',
    name: 'Zamiwala',
    description:
      'Property discovery and estate management — listings, projects, locations, admin tools, and mobile apps for buyers and agents.',
    features: ['Property & project listings', 'Admin & CRM dashboards', 'Web + Android application'],
    link: 'View Zamiwala →',
    delay: 'reveal-delay',
  },
  {
    href: 'https://edufy.shribi.com/',
    label: 'Visit Shribi Edufy',
    image: '/assets/thumbnails/edufy-shribi.webp',
    alt: 'Shribi Edufy school ERP',
    name: 'Shribi Edufy',
    description:
      'Advanced School ERP for admissions, academics, fees, HR, transport, exams, and parent communication — built for modern Indian schools.',
    features: ['Student Information System', 'Attendance Management', 'Homework & Assignments'],
    link: 'View Edufy →',
    delay: 'reveal-delay-2',
  },
]

// Free photos from Unsplash (Unsplash License: free for commercial use, no attribution required).
// They load from Unsplash's CDN, which Unsplash allows and recommends.
const unsplash = (id: string, width: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`

const serviceImages: Record<string, string> = {
  '/website-development-services/': unsplash('1499951360447-b19be8fe80f5', 800),
  '/mobile-app-development-services/': unsplash('1512941937669-90a1b58e7e9c', 800),
  '/billing-and-inventory-management-software/': '/assets/thumbnails/billint-thumbnail.webp',
  '/school-erp/': '/assets/thumbnails/edufy-shribi.webp',
  '/real-estate-website-development/': '/assets/thumbnails/zamiwala-thumbnail.webp',
  '/ai-automation-and-integration/': unsplash('1677442135703-1787eea5ce01', 800),
}

const marqueeItems = [
  'Website Development',
  'Mobile App Development',
  'Custom Software',
  'Billing & Inventory',
  'School ERP',
  'Real Estate CRM',
  'AI Integration',
]

const processSteps = [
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

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`eyebrow${light ? ' eyebrow--light' : ''}`}>{children}</p>
}

function Sparkle({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 0c1.6 9.6 10.4 18.4 20 20-9.6 1.6-18.4 10.4-20 20-1.6-9.6-10.4-18.4-20-20C9.6 18.4 18.4 9.6 20 0z" />
    </svg>
  )
}

function HireBadge() {
  return (
    <Link href="#contact" className="hv-badge" aria-label="Hire us — talk to our team">
      <svg className="hv-badge-ring" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path id="hv-badge-path" d="M60 60m-42 0a42 42 0 1 1 84 0a42 42 0 1 1 -84 0" />
        </defs>
        <text>
          <textPath href="#hv-badge-path">HIRE US • HIRE US • HIRE US • HIRE US •</textPath>
        </text>
      </svg>
      <span className="hv-badge-core">
        <Arrow />
      </span>
    </Link>
  )
}

export default function HomePageContent() {
  return (
    <div className="hv">
      {/* Hero */}
      <section className="hv-hero" id="home">
        <div className="container hv-hero-grid">
          <div className="hv-hero-copy">
            <Eyebrow>Software · Websites · Mobile Apps · AI</Eyebrow>
            <h1>
              Custom Software, Website &amp; <span className="hv-accent">Mobile App Development</span> for Growing
              Businesses
            </h1>
            <p className="hv-lead">
              Shribi helps businesses improve and manage their digital operations with custom software development,
              website and mobile application development, billing software, school ERP platforms and AI-powered
              solutions.
            </p>
            <div className="hv-hero-actions">
              <Link href="#services" className="btn btn-primary btn-arrow">
                Explore Services <Arrow />
              </Link>
              <Link href="#contact" className="hv-text-link">
                Talk to an expert
              </Link>
            </div>
            <ul className="hv-hero-checks">
              <li>Idea to launch under one team</li>
              <li>Long-term support after launch</li>
            </ul>
          </div>

          <div className="hv-collage" aria-hidden="true">
            <span className="hv-dots hv-dots--top" />
            <figure className="hv-tile hv-tile--a">
              <Image src={unsplash('1758873268695-1b55590e507a', 900)} alt="" fill sizes="(max-width: 900px) 45vw, 260px" priority />
            </figure>
            <figure className="hv-tile hv-tile--b">
              <Image src={unsplash('1551434678-e076c223a692', 800)} alt="" fill sizes="(max-width: 900px) 45vw, 260px" priority />
            </figure>
            <figure className="hv-tile hv-tile--c">
              <Image src={unsplash('1563986768609-322da13575f3', 800)} alt="" fill sizes="(max-width: 900px) 45vw, 260px" priority />
            </figure>
            <HireBadge />
            <Sparkle className="hv-sparkle hv-sparkle--lg" />
            <Sparkle className="hv-sparkle hv-sparkle--sm" />
          </div>
        </div>
      </section>

      {/* Services marquee */}
      <div className="hv-marquee" aria-hidden="true">
        <div className="hv-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={`${item}-${i}`}>
              {item}
              <Sparkle className="hv-marquee-star" />
            </span>
          ))}
        </div>
      </div>

      {/* About / partner */}
      <section className="hv-section hv-about" id="why">
        <div className="container">
          <div className="hv-head hv-head--center reveal">
            <Eyebrow>About Shribi</Eyebrow>
            <h2>A partner who understands your business</h2>
          </div>
          <div className="hv-about-grid">
            <div className="hv-about-media reveal">
              <figure className="hv-photo hv-photo--top">
                <Image src={unsplash('1577962917302-cd874c4e31d2', 900)} alt="A team discussing a project plan in a meeting" fill sizes="(max-width: 900px) 90vw, 480px" />
              </figure>
              <figure className="hv-photo hv-photo--bottom">
                <Image src={unsplash('1522071820081-009f0129c71c', 1200)} alt="Developers working together on laptops" fill sizes="(max-width: 900px) 90vw, 520px" />
              </figure>
              <HireBadge />
            </div>
            <div className="hv-about-copy reveal reveal-delay">
              <p>
                Our experience in building and operating our own products gives us a practical understanding of
                development, deployment, maintenance and long-term support. Whether you need a website, business
                application, mobile app or a custom software solution, we work closely with you to understand your
                requirements and build something that fits your business.
              </p>
              <WhyMetricsPanel />
              <ul className="hv-checks">
                <li>Transparent communication and realistic timelines</li>
                <li>Agile delivery with measurable milestones</li>
                <li>Long-term support after launch</li>
                <li>Dedicated teams for enterprise-grade delivery</li>
              </ul>
              <Link href="/about-us/" className="btn btn-primary btn-arrow">
                About Us <Arrow />
              </Link>
            </div>
          </div>
          <div className="hv-stats">
            <HeroStatsBar />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="hv-section hv-services" id="services">
        <div className="container">
          <div className="hv-head hv-head--split reveal">
            <div>
              <Eyebrow light>Our Services</Eyebrow>
              <h2>Our Core Services</h2>
              <p>Everything you need to build, run and grow your business online — delivered by one team.</p>
            </div>
            <Link href="/services/" className="hv-pill-light btn-arrow">
              View All Services <Arrow />
            </Link>
          </div>
          <div className="hv-service-grid">
            {coreServices.map((service, i) => (
              <div key={service.title} className={`reveal ${i % 3 === 1 ? 'reveal-delay' : i % 3 === 2 ? 'reveal-delay-2' : ''}`.trim()}>
                <Link href={service.href} className={`hv-service${i === 1 ? ' hv-service--featured' : ''}`}>
                  <figure className="hv-service-media">
                    <Image src={serviceImages[service.href] || '/assets/services.webp'} alt="" fill sizes="(max-width: 900px) 90vw, 360px" />
                  </figure>
                  <div className="hv-service-body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul>
                      {service.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    <span className="hv-service-link">
                      {service.linkLabel} <Arrow />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why clients trust us */}
      <section className="hv-section hv-trust" id="about">
        <div className="container hv-trust-grid">
          <div className="hv-trust-media reveal">
            <figure className="hv-photo">
              <Image src={unsplash('1600880292203-757bb62b4baf', 900)} alt="A client celebrating a successful project with the team" fill sizes="(max-width: 900px) 90vw, 480px" />
            </figure>
            <div className="hv-trust-note">
              <strong>150+</strong>
              <span>Projects delivered across India</span>
            </div>
          </div>
          <div>
            <div className="hv-head reveal">
              <Eyebrow>Why Choose Us</Eyebrow>
              <h2>Why Clients Trust Us</h2>
              <p>We deliver custom software, websites, mobile apps and business platforms to businesses across India.</p>
            </div>
            <div className="hv-trust-cards">
              {trustCards.map((card) => (
                <div key={card.title} className={`reveal ${card.delay}`.trim()}>
                  <article className="hv-trust-card">
                    <span className="hv-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                        {card.icon}
                      </svg>
                    </span>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </article>
                </div>
              ))}
            </div>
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
        </div>
      </section>

      <TechStack />

      {/* Products */}
      <section className="hv-section hv-work" id="companies">
        <div className="container">
          <div className="hv-head hv-head--split reveal">
            <div>
              <Eyebrow>Our Products</Eyebrow>
              <h2>The products we build and operate</h2>
              <p>Products built and operated by Shribi, committed to quality, support, and continuous innovation.</p>
            </div>
          </div>
          <div className="hv-work-grid">
            {products.map((product) => (
              <div key={product.name} className={`reveal ${product.delay}`.trim()}>
                <a href={product.href} className="hv-work-card" target="_blank" rel="noopener noreferrer" aria-label={product.label}>
                  <figure className="hv-work-media">
                    <Image src={product.image} alt={product.alt} fill sizes="(max-width: 768px) 100vw, 360px" />
                  </figure>
                  <div className="hv-work-body">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <ul>
                      {product.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                    <span className="hv-work-link">{product.link}</span>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-light testimonials hv-testimonials" id="testimonials">
        <div className="container">
          <div className="hv-head hv-head--center reveal">
            <Eyebrow>Testimonials</Eyebrow>
            <h2>Trusted by teams who run on Shribi</h2>
            <p>Voices from schools, traders, and property teams using our products every day.</p>
          </div>
          <TestimonialsSlider items={testimonials} />
        </div>
      </section>

      {/* Industries */}
      <section className="hv-section hv-industries" id="industries">
        <div className="container">
          <div className="hv-head hv-head--center reveal">
            <Eyebrow>Industries</Eyebrow>
            <h2>Industries We Serve</h2>
            <p>We serve businesses across various industries, from education to real estate and more.</p>
          </div>
          <div className="hv-industry-grid">
            {industries.map((name) => (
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

      {/* Contact */}
      <section className="section section-contact contact hv-contact" id="contact">
        <div className="container contact-grid">
          <div className="contact-info reveal">
            <Eyebrow light>Let&apos;s Connect</Eyebrow>
            <h2>Let&apos;s talk about your project</h2>
            <p>Have an idea, a business problem to solve, or an existing system that needs improvement? Tell us a little about what you’re looking for.</p>
            <p>Share the basics below and our team will get back to you within one business day. If you’re still figuring things out, that’s fine too—we can discuss the right approach together.</p>
            <div className="contact-details">
              <ContactLinks />
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  )
}
