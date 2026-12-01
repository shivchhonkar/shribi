import Image from 'next/image'
import Link from 'next/link'

import HeroStatsBar from '@/components/home/hero-stats-bar'
import { Arrow, CtaBand, Eyebrow, PageBanner, unsplash } from '@/components/shared/v2'

const founderImagePath = '/assets/Shiv chhonkar - founder of shribi.png'
const teamPlaceholderImage = '/assets/no-image.png'

const teamMembers = [
  {
    name: 'Beenu Chhonkar',
    role: 'Business Development Manager',
    bio: 'Drives business growth by building strong client relationships and identifying new opportunities for collaboration.',
    // image: teamPlaceholderImage,
    image: '/assets/beenu.jpeg',
    delay: 'reveal-delay-3',
  },  
  {
    name: 'Gaurav Singh',
    role: 'Sr. Software Engineer',
    bio: 'Experienced in architecting robust applications and leading development teams to deliver high-quality products.',
    image: teamPlaceholderImage,
    delay: 'reveal-delay',
  },
  {
    name: 'Krishna',
    role: 'Sr. Software Engineer',
    bio: 'Specializes in system design, backend development, and integrating innovative technologies to solve complex problems.',
    image: teamPlaceholderImage,
    delay: 'reveal-delay-2',
  },
  {
    name: 'Hemant Sharma',
    role: 'Software Engineer',
    bio: 'Passionate about building efficient and scalable software solutions with a focus on clean code and best practices.',
    image: '/assets/hemant.jpeg',
    delay: '',
  },
  
]

const kpiCards = [
  {
    icon: (
      <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    ),
    value: '100+',
    label: 'Happy Clients',
    detail: 'Across the globe',
    delay: '',
  },
  {
    icon: (
      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    ),
    value: '250+',
    label: 'Projects Delivered',
    detail: 'Successful deployments',
    delay: 'reveal-delay',
  },
  {
    icon: <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />,
    value: '14+',
    label: 'Years of Experience',
    detail: 'Industry expertise',
    delay: 'reveal-delay-2',
  },
  {
    icon: (
      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    ),
    value: '99%',
    label: 'Client Retention',
    detail: 'Long-term partnerships',
    delay: 'reveal-delay-3',
  },
]

const whyCards = [
  {
    icon: <path d="M13 10V3L4 14h7v7l9-11h-7z" />,
    title: 'Experience meets innovation',
    text: 'Shribi combines experienced leadership with young engineering talent from GLA University, enabling us to deliver modern solutions with agility and efficiency.',
    delay: '',
  },
  {
    icon: (
      <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    ),
    title: 'Cost-effective development',
    text: 'Our development model allows businesses to access high-quality software engineering services at competitive pricing.',
    delay: 'reveal-delay',
  },
  {
    icon: (
      <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    ),
    title: 'Customer-centric approach',
    text: 'We work closely with clients to understand business requirements and build solutions tailored to their unique needs.',
    delay: 'reveal-delay-2',
  },
]

const expertiseItems = [
  {
    icon: <path d="M8 9l-3 3 3 3M16 9l3 3-3 3M14 4l-4 16" />,
    label: 'Enterprise software development',
  },
  {
    icon: (
      <>
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
      </>
    ),
    label: 'Product engineering',
  },
  {
    icon: (
      <>
        <path d="M4 7v10M20 7v10M7 7h10v10H7z" />
        <path d="M10 10h4v4h-4z" />
      </>
    ),
    label: 'Software architecture',
  },
  {
    icon: <path d="M3 21h18M5 21V7l7-4 7 4v14" />,
    label: 'CRM & ERP systems',
  },
  {
    icon: <path d="M7 18a4 4 0 01-.88-7.9A5 5 0 0117.5 8.5 4.5 4.5 0 0119 17H7z" />,
    label: 'Cloud-based applications',
  },
  {
    icon: (
      <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    ),
    label: 'Team leadership & delivery management',
  },
]

const partnershipCard = {
  icon: (
    <path d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 100 3m0-3a1.5 1.5 0 110 3m6-3v6a1.5 1.5 0 01-3 0v-6m3 0a1.5 1.5 0 100-3m0 3a1.5 1.5 0 110-3" />
  ),
  title: 'Long-term partnership',
  text: 'We focus on building long-term relationships by providing continuous support, enhancements, and technology guidance.',
  delay: 'reveal-delay-3',
}

export default function AboutPageContent() {
  return (
    <div className="hv">
      <PageBanner
        id="about-hero"
        crumb="About Us"
        eyebrow="About Shribi"
        title={
          <>
            Innovative software for <span className="hv-accent">growing businesses</span>
          </>
        }
        lead="Shribi Technologies is a software development company focused on delivering innovative, scalable, and cost-effective digital solutions for businesses of all sizes."
        actions={
          <>
            <Link href="/services/" className="btn btn-primary btn-arrow">
              Explore Services <Arrow />
            </Link>
            <Link href="/contact/" className="hv-text-link">
              Talk to an Expert
            </Link>
          </>
        }
        photos={[
          { src: unsplash('1557804506-669a67965ba0', 900), alt: 'A team planning a project at a whiteboard', position: '60% center' },
          { src: unsplash('1637589308599-3478cc55510d', 700), alt: 'A software developer working on his laptop', position: '45% center' },
        ]}
      />

      {/* Who we are */}
      <section className="hv-section hv-about" id="who-we-are">
        <div className="container">
          <div className="hv-head hv-head--center reveal">
            <Eyebrow>Who We Are</Eyebrow>
            <h2>Experienced leadership, fresh engineering talent</h2>
          </div>
          <div className="hv-about-grid">
            <div className="hv-about-media reveal">
              <figure className="hv-photo hv-photo--top">
                <Image src={unsplash('1531498860502-7c67cf02f657', 800)} alt="Young engineers coding together" fill sizes="(max-width: 900px) 90vw, 480px" />
              </figure>
              <figure className="hv-photo hv-photo--bottom">
                <Image src={unsplash('1559136555-9303baea8ebd', 1200)} alt="A bright, open software studio" fill sizes="(max-width: 900px) 90vw, 520px" />
              </figure>
              <div className="hv-years">
                <strong>14+</strong>
                <span>Years of leadership experience</span>
              </div>
            </div>
            <div className="hv-about-copy reveal reveal-delay">
              <p>
                Shribi Technologies is a software development company focused on delivering innovative, scalable, and
                cost-effective digital solutions for businesses of all sizes.
              </p>
              <p>
                Shribi combines experienced leadership with young engineering talent from GLA University, enabling us
                to deliver modern solutions with agility and efficiency.
              </p>
              <ul className="hv-checks">
                <li>Experienced leadership</li>
                <li>Young engineering talent</li>
                <li>Cost-effective development</li>
                <li>Long-term partnership</li>
              </ul>
              <Link href="/services/" className="btn btn-primary btn-arrow">
                Our Services <Arrow />
              </Link>
            </div>
          </div>
          <div className="hv-stats">
            <HeroStatsBar />
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="hv-section hv-services hv-vm" id="vision-mission">
        <div className="container">
          <div className="hv-head hv-head--center reveal">
            <Eyebrow light>Vision &amp; Mission</Eyebrow>
            <h2>What drives us</h2>
          </div>
          <div className="hv-vm-grid">
            <div className="reveal">
              <article className="hv-vm-card">
                <span className="hv-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </span>
                <p className="hv-vm-label">Our Vision</p>
                <h3>Trusted technology partner worldwide</h3>
                <p>
                  To become a trusted technology partner for businesses worldwide by delivering innovative software
                  solutions that drive digital transformation and sustainable growth.
                </p>
              </article>
            </div>
            <div className="reveal reveal-delay">
              <article className="hv-vm-card hv-vm-card--featured">
                <span className="hv-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="12" cy="12" r="1" />
                  </svg>
                </span>
                <p className="hv-vm-label">Our Mission</p>
                <h3>Empowering organizations with reliable software</h3>
                <p>
                  To empower organizations with reliable, scalable, and affordable software solutions that streamline
                  operations, enhance customer experiences, and create measurable business value.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose Shribi */}
      <section className="hv-section hv-trust" id="why-shribi">
        <div className="container hv-trust-grid">
          <div className="hv-trust-media reveal">
            <figure className="hv-photo">
              <Image src={unsplash('1532622785990-d2c36a76f5a6', 900)} alt="Two people mapping out a solution on a whiteboard" fill sizes="(max-width: 900px) 90vw, 480px" />
            </figure>
            <div className="hv-trust-note">
              <strong>24/7</strong>
              <span>Support availability for our clients</span>
            </div>
          </div>
          <div>
            <div className="hv-head reveal">
              <Eyebrow>Why Choose Shribi</Eyebrow>
              <h2>Experience meets innovation</h2>
            </div>
            <div className="hv-trust-cards">
              {[...whyCards, partnershipCard].map((card) => (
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

      {/* Founder */}
      <section className="hv-section hv-founder" id="founder">
        <div className="container hv-founder-grid">
          <div className="hv-founder-media reveal">
            <figure className="hv-photo hv-founder-photo">
              <Image src={founderImagePath} alt="Shivram Chhonkar, Founder of Shribi Technologies" fill sizes="(max-width: 900px) 90vw, 420px" />
            </figure>
            <div className="hv-founder-tag">
              <strong>Shivram Chhonkar</strong>
              <span>Founder, Shribi Technologies</span>
            </div>
          </div>
          <div className="hv-founder-copy reveal reveal-delay">
            <Eyebrow>Founder &amp; Leadership</Eyebrow>
            <h2>Shivram Chhonkar</h2>
            <p className="hv-founder-role">Founder, Shribi Technologies</p>
            <p>
              Shribi Technologies is led by Shivram Chhonkar, a software professional with more than 14 years of
              experience in enterprise application development, product engineering, and digital transformation
              initiatives.
            </p>
            <p>
              Throughout his career, Shivram has contributed to the development and delivery of software solutions for
              global organizations, including multinational companies such as R Systems International and Fareportal.
            </p>
            <p>
              With a strong background in building scalable technology platforms and managing software delivery teams,
              Shivram brings strategic direction, technical excellence, and a customer-focused approach to Shribi
              Technologies.
            </p>
            <div className="hv-expertise">
              <p className="hv-expertise-title">Areas of Expertise</p>
              <ul>
                {expertiseItems.map((item) => (
                  <li key={item.label}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      {item.icon}
                    </svg>
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="hv-section hv-team" id="team">
        <div className="container">
          <div className="hv-head hv-head--center reveal">
            <Eyebrow>Our Team</Eyebrow>
            <h2>Meet the team behind Shribi</h2>
            <p>Our team of experienced professionals who are passionate about building innovative software solutions.</p>
          </div>
          <div className="hv-team-grid">
            {teamMembers.map((member) => {
              const isPlaceholder = member.image === teamPlaceholderImage
              return (
                <div key={member.name} className={`reveal ${member.delay}`.trim()}>
                  <article className="hv-team-card">
                    <figure className={`hv-team-photo${isPlaceholder ? ' hv-team-photo--placeholder' : ''}`}>
                      <Image
                        src={member.image}
                        alt={isPlaceholder ? `${member.name} profile placeholder` : member.name}
                        fill
                        sizes="(max-width: 640px) 90vw, 260px"
                      />
                    </figure>
                    <div className="hv-team-body">
                      <h3>{member.name}</h3>
                      <p className="hv-team-role">{member.role}</p>
                      <p>{member.bio}</p>
                    </div>
                  </article>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Our Commitment"
        title="Technology that creates lasting value"
        text="At Shribi, we are committed to delivering reliable, scalable, and business-focused software solutions that create lasting value for our clients. We believe technology should simplify operations, improve productivity, and enable sustainable growth."
        image={unsplash('1556761175-4b46a572b786', 1400)}
      >
        <Link href="/contact/" className="hv-pill-light btn-arrow">
          Get in touch <Arrow />
        </Link>
      </CtaBand>
    </div>
  )
}
