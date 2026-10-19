import type { ServiceLandingContent } from '@/lib/service-landing-content'

type CityProfile = {
  slug: string
  name: string
  state: string
  region: string
  audience: string
  context: string
  meet: string
  officeAnswer: string
}

type ServiceKind = 'website' | 'software' | 'mobile'

const cities: CityProfile[] = [
  {
    slug: 'mathura',
    name: 'Mathura',
    state: 'Uttar Pradesh',
    region: 'Mathura, Vrindavan, and the Agra corridor',
    audience: 'schools, clinics, shops, manufacturers, and hospitality businesses',
    context:
      'Shribi Technologies is based in Mathura, on NH-19 near GLA University. Local teams can sit with us in person and still get the same engineering we use for products shipped across India.',
    meet: 'Visit the Mathura office near GLA University, or start with a video call.',
    officeAnswer:
      'Yes. The office is at NH-19, 43 KA Bhag Near GLA University, Mathura, Uttar Pradesh 281406.',
  },
  {
    slug: 'agra',
    name: 'Agra',
    state: 'Uttar Pradesh',
    region: 'Agra, Firozabad, and the Yamuna belt',
    audience: 'hotels, travel desks, handicraft exporters, and trading firms',
    context:
      'Agra businesses sell to visitors and to buyers across India. Shribi is based a short trip away in Mathura, so reviews can happen in Agra or at our office, with the build continuing between meetings.',
    meet: 'Meet in Agra or at the Mathura office, or start on a video call.',
    officeAnswer:
      'Shribi’s office is in Mathura, a short trip from Agra. We meet Agra clients there, in Agra, or on a video call. We do not list a separate Agra street address.',
  },
  {
    slug: 'noida',
    name: 'Noida',
    state: 'Uttar Pradesh',
    region: 'Noida and the wider NCR',
    audience: 'product companies, IT services firms, and operations teams',
    context:
      'Noida teams usually need a working product, not a long pitch cycle. Shribi builds from Mathura and meets Noida clients when a workshop, demo, or rollout needs to be in the room.',
    meet: 'Start on a call, then meet in Noida when the project needs it.',
    officeAnswer:
      'Shribi’s office is in Mathura. We work with Noida companies remotely and meet in Noida when a project needs an on-site workshop or review.',
  },
  {
    slug: 'gurugram',
    name: 'Gurugram',
    state: 'Haryana',
    region: 'Gurugram and the NCR',
    audience: 'corporate teams, services firms, and growing product brands',
    context:
      'Gurugram companies often already have a brand and a process. They need software, a site, or an app that fits how the team actually works. Shribi delivers from Mathura, with planned visits to Gurugram.',
    meet: 'Work remotely week to week, and meet in Gurugram for kickoff or rollout.',
    officeAnswer:
      'Shribi’s office is in Mathura. Gurugram work is remote-first, with visits scheduled for discovery, demos, and go-live.',
  },
  {
    slug: 'lucknow',
    name: 'Lucknow',
    state: 'Uttar Pradesh',
    region: 'Lucknow and central Uttar Pradesh',
    audience: 'education groups, clinics, retailers, and family businesses',
    context:
      'Lucknow businesses are modernising admissions, billing, and customer follow-up. Shribi is a Uttar Pradesh team based in Mathura, and we deliver for Lucknow clients with shared previews and visits when they help.',
    meet: 'Review on a video call, or plan a Lucknow visit around a milestone.',
    officeAnswer:
      'Shribi’s office is in Mathura, Uttar Pradesh. Lucknow clients work with us remotely, and we travel for workshops when the project calls for it.',
  },
  {
    slug: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    region: 'Jaipur and nearby Rajasthan markets',
    audience: 'hospitality brands, exporters, jewellers, and retail businesses',
    context:
      'Jaipur companies sell through showrooms, marketplaces, and repeat buyers. Shribi builds the website, system, or app behind that work from Mathura, with remote reviews and visits to Jaipur when useful.',
    meet: 'Share references on a call, then meet in Jaipur if a workshop will save time.',
    officeAnswer:
      'Shribi’s office is in Mathura. We do not run a Jaipur office. Jaipur projects are delivered remotely, with visits arranged for discovery or training.',
  },
  {
    slug: 'bengaluru',
    name: 'Bengaluru',
    state: 'Karnataka',
    region: 'Bengaluru',
    audience: 'product startups and established technology and services companies',
    context:
      'Bengaluru teams are used to shipping in short cycles. Shribi works as a delivery partner from Mathura: clear scope, weekly builds, and the same stack we use on our own billing, school, and property products.',
    meet: 'Run the project on calls and shared builds, and meet in Bengaluru when a workshop is worth the trip.',
    officeAnswer:
      'Shribi’s office is in Mathura. Bengaluru engagements are remote, with on-site workshops when they are the faster way to align a team.',
  },
  {
    slug: 'hyderabad',
    name: 'Hyderabad',
    state: 'Telangana',
    region: 'Hyderabad',
    audience: 'IT services firms, startups, and growing operations teams',
    context:
      'Hyderabad companies often need a site, an internal system, or a mobile app that matches an existing process. Shribi designs and builds that work from Mathura and reviews it with your team on a weekly cadence.',
    meet: 'Kick off on a video call and schedule a Hyderabad visit only when it moves the project forward.',
    officeAnswer:
      'Shribi’s office is in Mathura. Hyderabad clients collaborate remotely. We travel for a workshop or training session when the project needs it.',
  },
  {
    slug: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    region: 'Mumbai',
    audience: 'trading houses, services firms, and consumer brands',
    context:
      'Mumbai teams need vendors who can start from a real workflow and show progress every week. Shribi builds websites, business systems, and mobile apps from Mathura and stays on a shared review rhythm with Mumbai clients.',
    meet: 'Start with a working session on a call. Mumbai visits are planned around discovery or launch.',
    officeAnswer:
      'Shribi’s office is in Mathura. Mumbai projects run remotely, with visits arranged when a room full of stakeholders will shorten the work.',
  },
  {
    slug: 'aligarh',
    name: 'Aligarh',
    state: 'Uttar Pradesh',
    region: 'Aligarh and nearby western Uttar Pradesh',
    audience: 'lock and hardware makers, colleges, clinics, and trading firms',
    context:
      'Aligarh businesses sell locks, hardware, and services well beyond the city, and colleges and clinics need sites and systems their own staff can run. Shribi builds that work from Mathura and reviews it with Aligarh teams on a weekly cadence.',
    meet: 'Start on a video call, and plan an Aligarh visit when a workshop will save a week of messages.',
    officeAnswer:
      'Shribi’s office is in Mathura. We do not list an Aligarh street address. Aligarh clients work with us remotely, and we travel for a workshop when the project needs it.',
  },
  {
    slug: 'hathras',
    name: 'Hathras',
    state: 'Uttar Pradesh',
    region: 'Hathras and the Mathura–Aligarh belt',
    audience: 'spice traders, small manufacturers, schools, and family shops',
    context:
      'Hathras trade still runs through mandis, family firms, and a lot of phone follow-up. Shribi is based a short trip away in Mathura, so a review can happen in Hathras or at our office, with the build continuing between meetings.',
    meet: 'Meet in Hathras or at the Mathura office, or start on a video call.',
    officeAnswer:
      'Shribi’s office is in Mathura, a short trip from Hathras. We meet Hathras clients there, in Hathras, or on a video call. We do not list a separate Hathras street address.',
  },
  {
    slug: 'kosi-kalan',
    name: 'Kosi Kalan',
    state: 'Uttar Pradesh',
    region: 'Kosi Kalan, Kotwan, and the NH-19 stretch toward Hodal',
    audience: 'highway traders, workshops, and growing local brands',
    context:
      'Kosi Kalan sits on NH-19 in Mathura district, between the city and the Haryana border. Traders and workshops here need a site or a simple system more than a long pitch. Shribi’s office is a short drive down the same highway.',
    meet: 'Visit the Mathura office, meet in Kosi Kalan, or start on a video call.',
    officeAnswer:
      'Shribi’s office is in Mathura, a short trip from Kosi Kalan. We meet clients there, in Kosi Kalan, or on a video call. We do not list a separate Kosi Kalan street address.',
  },
  {
    slug: 'kotwan',
    name: 'Kotwan',
    state: 'Uttar Pradesh',
    region: 'Kotwan, Kosi Kalan, and the Mathura–Hodal highway',
    audience: 'local traders, workshops, and family businesses along NH-19',
    context:
      'Kotwan is on the same Mathura–Delhi highway stretch as Kosi Kalan. Most work here is trade and small operations that still live in registers and WhatsApp. Shribi is based in Mathura, close enough for an in-person review without a city office in Kotwan.',
    meet: 'Meet at the Mathura office or in Kotwan, or start on a video call.',
    officeAnswer:
      'Shribi’s office is in Mathura, a short trip from Kotwan. We do not list a Kotwan street address. Reviews happen at our Mathura office, in Kotwan, or on a video call.',
  },
  {
    slug: 'ghaziabad',
    name: 'Ghaziabad',
    state: 'Uttar Pradesh',
    region: 'Ghaziabad and the NCR industrial belt',
    audience: 'manufacturers, distributors, and operations teams',
    context:
      'Ghaziabad companies usually already have orders, branches, and a process held together by sheets. They need a website, an ERP-style system, or a staff app that matches that work. Shribi delivers from Mathura and meets in Ghaziabad when a workshop is the faster path.',
    meet: 'Kick off on a call, then meet in Ghaziabad for discovery or rollout.',
    officeAnswer:
      'Shribi’s office is in Mathura. Ghaziabad work is remote-first, with visits scheduled for discovery, demos, and go-live. We do not list a Ghaziabad street address.',
  },
  {
    slug: 'meerut',
    name: 'Meerut',
    state: 'Uttar Pradesh',
    region: 'Meerut and western Uttar Pradesh',
    audience: 'sports-goods makers, publishers, traders, and education groups',
    context:
      'Meerut businesses sell sports goods, print, and services across India, and a lot of that pipeline still sits with one salesperson’s phone. Shribi builds the site, CRM, or catalogue system from Mathura and reviews it with Meerut teams every week.',
    meet: 'Share samples on a video call, and plan a Meerut visit around a milestone.',
    officeAnswer:
      'Shribi’s office is in Mathura. Meerut clients work with us remotely, and we travel for workshops when the project calls for it. We do not list a Meerut street address.',
  },
  {
    slug: 'hodal',
    name: 'Hodal',
    state: 'Haryana',
    region: 'Hodal and the Mathura–Palwal highway',
    audience: 'highway traders, agri businesses, and local retailers',
    context:
      'Hodal is the Haryana town on NH-19 just beyond Mathura district. Trade here is local and highway-facing, and most follow-up still happens on calls. Shribi’s Mathura office is a short trip down the same road.',
    meet: 'Meet in Hodal or at the Mathura office, or start on a video call.',
    officeAnswer:
      'Shribi’s office is in Mathura, a short trip from Hodal. We meet Hodal clients there, in Hodal, or on a video call. We do not list a separate Hodal street address.',
  },
  {
    slug: 'palwal',
    name: 'Palwal',
    state: 'Haryana',
    region: 'Palwal and the Delhi–Agra highway',
    audience: 'logistics firms, traders, and local manufacturers',
    context:
      'Palwal sits on the Delhi–Agra corridor, so a lot of businesses here move goods as much as they sell locally. Shribi builds the website or operations system from Mathura and meets Palwal teams in town or at our office when a review should be in the room.',
    meet: 'Start on a call, then meet in Palwal or at the Mathura office.',
    officeAnswer:
      'Shribi’s office is in Mathura. We work with Palwal companies remotely and meet in Palwal or Mathura when a project needs an on-site review. We do not list a Palwal street address.',
  },
  {
    slug: 'ballabhgarh',
    name: 'Ballabhgarh',
    state: 'Haryana',
    region: 'Ballabhgarh and the Faridabad industrial belt',
    audience: 'factory owners, suppliers, and industrial service firms',
    context:
      'Ballabhgarh runs on factories, vendors, and dispatch. The useful software is usually stock, orders, and a site that purchasing teams can trust. Shribi builds that from Mathura and visits Ballabhgarh for kickoff or training.',
    meet: 'Review drawings and workflows on a call, and meet in Ballabhgarh when the floor team should be in the room.',
    officeAnswer:
      'Shribi’s office is in Mathura. Ballabhgarh projects are remote-first, with visits for discovery and training. We do not list a Ballabhgarh street address.',
  },
  {
    slug: 'sohna',
    name: 'Sohna',
    state: 'Haryana',
    region: 'Sohna and southern Gurugram',
    audience: 'developers, local brands, and growing commercial teams',
    context:
      'Sohna is growing along the southern Gurugram road, with new commercial work beside older local trade. Teams here need a clear website or a small business system more than a large product pitch. Shribi delivers from Mathura, with visits to Sohna when they help.',
    meet: 'Start on a video call, and meet in Sohna for a workshop or handover.',
    officeAnswer:
      'Shribi’s office is in Mathura. Sohna work is remote, with visits arranged for discovery or training. We do not list a Sohna street address.',
  },
  {
    slug: 'bharatpur',
    name: 'Bharatpur',
    state: 'Rajasthan',
    region: 'Bharatpur and the Rajasthan side of the Mathura border',
    audience: 'hotels, travel desks, agri traders, and family businesses',
    context:
      'Bharatpur is a short trip from Mathura, with tourism, trade, and family firms that still take bookings and orders by phone. Shribi can review the work in Bharatpur or at the Mathura office and keep building between those meetings.',
    meet: 'Meet in Bharatpur or at the Mathura office, or start on a video call.',
    officeAnswer:
      'Shribi’s office is in Mathura, a short trip from Bharatpur. We meet Bharatpur clients there, in Bharatpur, or on a video call. We do not list a separate Bharatpur street address.',
  },
  {
    slug: 'gwalior',
    name: 'Gwalior',
    state: 'Madhya Pradesh',
    region: 'Gwalior and northern Madhya Pradesh',
    audience: 'traders, education groups, hotels, and established family firms',
    context:
      'Gwalior companies sell through showrooms, institutions, and repeat buyers across Madhya Pradesh. Shribi designs the website, business system, or app from Mathura and stays on a weekly review rhythm with the Gwalior team.',
    meet: 'Run the project on calls and shared builds, and visit Gwalior when a workshop is worth the trip.',
    officeAnswer:
      'Shribi’s office is in Mathura. We do not run a Gwalior office. Gwalior projects are delivered remotely, with visits arranged for discovery or training.',
  },
  {
    slug: 'jhansi',
    name: 'Jhansi',
    state: 'Uttar Pradesh',
    region: 'Jhansi and Bundelkhand',
    audience: 'traders, institutions, and regional service businesses',
    context:
      'Jhansi businesses serve Bundelkhand and the routes through the city. A lot of enquiries, billing, and follow-up still sit in separate books. Shribi builds the site or system from Mathura and reviews it with Jhansi teams on a fixed weekly call.',
    meet: 'Start on a video call, and plan a Jhansi visit around discovery or training.',
    officeAnswer:
      'Shribi’s office is in Mathura. Jhansi clients collaborate remotely. We travel for a workshop when the project needs it. We do not list a Jhansi street address.',
  },
  {
    slug: 'firozabad',
    name: 'Firozabad',
    state: 'Uttar Pradesh',
    region: 'Firozabad and the glassware belt near Agra',
    audience: 'glassware makers, exporters, and trading houses',
    context:
      'Firozabad sells glassware to buyers who never visit the factory. Catalogues, dealer orders, and dispatch updates are the real product. Shribi is based in Mathura, a short trip away, and builds the site or order system those workshops actually need.',
    meet: 'Meet in Firozabad or at the Mathura office, or start with catalogue samples on a call.',
    officeAnswer:
      'Shribi’s office is in Mathura, a short trip from Firozabad. We meet clients there, in Firozabad, or on a video call. We do not list a separate Firozabad street address.',
  },
  {
    slug: 'khurja',
    name: 'Khurja',
    state: 'Uttar Pradesh',
    region: 'Khurja and the Bulandshahr ceramics belt',
    audience: 'pottery makers, ceramic exporters, and dealer networks',
    context:
      'Khurja’s ceramics business depends on catalogues, dealer repeats, and export paperwork that often lives in photos and WhatsApp. Shribi builds the website or order system from Mathura and reviews samples with Khurja teams before the public site goes live.',
    meet: 'Share a product list on a call, then meet in Khurja if a workshop will unblock the catalogue.',
    officeAnswer:
      'Shribi’s office is in Mathura. Khurja projects run remotely, with visits for catalogue reviews and training. We do not list a Khurja street address.',
  },
  {
    slug: 'jewar',
    name: 'Jewar',
    state: 'Uttar Pradesh',
    region: 'Jewar and the Noida International Airport corridor',
    audience: 'land and project teams, local businesses, and new commercial operators',
    context:
      'Jewar is changing quickly around the airport corridor. Teams need project sites, enquiry flows, and simple operating systems before the area fills in. Shribi builds that from Mathura and meets in Jewar when a site visit is the useful next step.',
    meet: 'Start on a call, then meet in Jewar when the project or the site should be seen in person.',
    officeAnswer:
      'Shribi’s office is in Mathura. We do not list a Jewar street address. Jewar clients work remotely with us, and we visit for workshops or site reviews when they help.',
  },
  {
    slug: 'faridabad',
    name: 'Faridabad',
    state: 'Haryana',
    region: 'Faridabad and the NCR industrial belt',
    audience: 'manufacturers, suppliers, and multi-branch operators',
    context:
      'Faridabad factories and suppliers already have customers. The gap is usually a trustworthy website plus stock, dispatch, and dealer follow-up that is not trapped in one inbox. Shribi builds that from Mathura and visits Faridabad for kickoff or go-live.',
    meet: 'Work remotely week to week, and meet in Faridabad for discovery or rollout.',
    officeAnswer:
      'Shribi’s office is in Mathura. Faridabad work is remote-first, with visits scheduled for discovery, demos, and go-live. We do not list a Faridabad street address.',
  },
  {
    slug: 'bulandshahr',
    name: 'Bulandshahr',
    state: 'Uttar Pradesh',
    region: 'Bulandshahr, Khurja, and western Uttar Pradesh',
    audience: 'agri traders, local manufacturers, and family businesses',
    context:
      'Bulandshahr trade runs through mandis, family firms, and the ceramics work around Khurja. Owners need a site buyers can trust and a system that is clearer than a register. Shribi delivers that from Mathura, with visits when a workshop beats another call.',
    meet: 'Review on a video call, or plan a Bulandshahr visit around a milestone.',
    officeAnswer:
      'Shribi’s office is in Mathura. Bulandshahr clients work with us remotely, and we travel for workshops when the project calls for it. We do not list a Bulandshahr street address.',
  },
  {
    slug: 'bhiwadi',
    name: 'Bhiwadi',
    state: 'Rajasthan',
    region: 'Bhiwadi and the Rajasthan–Haryana industrial border',
    audience: 'factory teams, vendors, and industrial service firms',
    context:
      'Bhiwadi is an industrial town. The useful build is usually vendor coordination, dispatch, and a site that buyers from outside Rajasthan can read. Shribi does that work from Mathura and comes to Bhiwadi when the plant team should review the flow in person.',
    meet: 'Start with the current order flow on a call, and meet in Bhiwadi for a floor review if it will shorten the scope.',
    officeAnswer:
      'Shribi’s office is in Mathura. We do not run a Bhiwadi office. Bhiwadi projects are delivered remotely, with visits arranged for discovery or training.',
  },
  {
    slug: 'neemrana',
    name: 'Neemrana',
    state: 'Rajasthan',
    region: 'Neemrana and the NH-48 industrial belt',
    audience: 'manufacturing units, vendor teams, and plant operations staff',
    context:
      'Neemrana’s industrial belt runs on shifts, vendors, and buyers who are not in the same town. A plant site, a dispatch screen, or a staff app is more useful than a brochure. Shribi builds those from Mathura and visits Neemrana when a workshop should happen on site.',
    meet: 'Kick off on a video call and schedule a Neemrana visit only when the plant team needs to be in the room.',
    officeAnswer:
      'Shribi’s office is in Mathura. Neemrana clients collaborate remotely. We travel for a workshop or training session when the project needs it. We do not list a Neemrana street address.',
  },
]

const serviceOrder: ServiceKind[] = ['website', 'software', 'mobile']

function offerings(kind: ServiceKind, city: CityProfile): ServiceLandingContent['offerings'] {
  if (kind === 'website') {
    return [
      {
        icon: 'web',
        title: 'Business websites',
        description: `Company sites for ${city.name} brands that need a clear offer, calls, and WhatsApp enquiries.`,
        features: ['Mobile-first pages', 'Contact and WhatsApp', 'On-page SEO', 'Analytics setup'],
      },
      {
        icon: 'estate',
        title: 'E-commerce stores',
        description: `Online catalogues and checkout for ${city.audience} that sell beyond the showroom.`,
        features: ['Product catalogue', 'Secure checkout', 'Offers and coupons', 'Order updates'],
      },
      {
        icon: 'erp',
        title: 'CMS websites',
        description: 'Sites your team can update — pages, blogs, offers, and galleries — without waiting on a developer.',
        features: ['Editable pages', 'Blog or news', 'Role-based access', 'Handover training'],
      },
      {
        icon: 'ai',
        title: 'Campaign and booking pages',
        description: `Landing pages and enquiry flows for launches, admissions, and seasonal demand in ${city.region}.`,
        features: ['Lead forms', 'Offer pages', 'Booking enquiries', 'Ad landing pages'],
      },
    ]
  }

  if (kind === 'software') {
    return [
      {
        icon: 'erp',
        title: 'Custom business software',
        description: `Tools shaped around how ${city.name} teams actually take orders, assign work, and report.`,
        features: ['Role-based access', 'Workflow screens', 'Reports', 'Audit history'],
      },
      {
        icon: 'billing',
        title: 'ERP and operations systems',
        description: 'Inventory, billing, branches, and approvals in one system instead of scattered spreadsheets.',
        features: ['Billing and stock', 'Branch workflows', 'Approvals', 'Exports'],
      },
      {
        icon: 'web',
        title: 'CRM',
        description: 'A shared view of leads, follow-ups, and customers so sales does not live in personal inboxes.',
        features: ['Lead pipeline', 'Follow-up reminders', 'Customer history', 'Team assignments'],
      },
      {
        icon: 'ai',
        title: 'Integrations and dashboards',
        description: 'Connect payments, WhatsApp, accounting, or existing tools, and show the numbers leadership asks for.',
        features: ['API integrations', 'Dashboards', 'Alerts', 'Data import'],
      },
    ]
  }

  return [
    {
      icon: 'mobile',
      title: 'Android apps',
      description: `Android apps for customers or staff in ${city.name}, published and maintained after the first release.`,
      features: ['Phone and tablet layouts', 'Offline-friendly flows', 'Push notifications', 'Play Store release'],
    },
    {
      icon: 'web',
      title: 'iOS apps',
      description: 'iPhone and iPad apps with the same business rules as Android, tested before App Store submission.',
      features: ['iPhone layouts', 'iPad support', 'TestFlight builds', 'App Store release'],
    },
    {
      icon: 'ai',
      title: 'Cross-platform apps',
      description: 'Flutter or React Native when one codebase should cover both stores without splitting the roadmap.',
      features: ['Shared codebase', 'Android and iOS', 'Faster updates', 'Design system'],
    },
    {
      icon: 'erp',
      title: 'Business mobile apps',
      description: `Field, sales, and operations apps for ${city.audience}, tied to the system your office already uses.`,
      features: ['Staff logins', 'Orders and tasks', 'Photo capture', 'Office sync'],
    },
  ]
}

function buildPage(city: CityProfile, kind: ServiceKind): ServiceLandingContent {
  const place = `${city.name}, ${city.state}, India`

  if (kind === 'website') {
    return {
      slug: `website-development-company-in-${city.slug}`,
      path: `/website-development-company-in-${city.slug}/`,
      navLabel: `Website development in ${city.name}`,
      title: `Website Development Company in ${city.name}`,
      description: `Shribi is a website development company in ${city.name}. We design business websites and e-commerce stores for ${city.audience}.`,
      keywords: [
        `website development company in ${city.name}`,
        `web design company ${city.name}`,
        `e-commerce website development ${city.name}`,
        `website developers in ${city.state}`,
      ],
      eyebrow: `Website Development Company in ${city.name}`,
      h1: 'Website development company in',
      h1Highlight: city.name,
      lead: `Websites and e-commerce for ${city.region}. We design, build, and launch sites that explain your offer and take orders or enquiries.`,
      overviewTag: city.name,
      overviewTitle: `Websites and online stores for ${city.name} businesses`,
      overviewText: `${city.context} This page covers business websites and e-commerce: marketing sites, catalogues, checkout, and pages your team can edit after launch.`,
      offeringsTag: 'Websites and e-commerce',
      offeringsTitle: `What we build for ${city.name}`,
      offeringsIntro: `For ${city.audience} that need a site people can find, trust, and buy from.`,
      offerings: offerings(kind, city),
      processTitle: `How a ${city.name} website project runs`,
      processIntro: city.meet,
      process: [
        { title: 'Discover', text: `Pages, audience, and what a good enquiry or order looks like for your ${city.name} business.` },
        { title: 'Design', text: 'Sitemap and UI you can review before development starts.' },
        { title: 'Develop', text: 'Responsive pages, catalogue or CMS, forms, and payment setup when you sell online.' },
        { title: 'Launch', text: 'Checks, basic SEO, go-live, and a handover so your team can update the site.' },
      ],
      whyTitle: `Why ${city.name} teams work with Shribi`,
      why: [
        { title: 'Websites and stores', text: 'Company sites and e-commerce, scoped so you are not buying a portal you do not need.' },
        { title: 'Built to be found', text: 'Clean pages, fast loads, and content search engines and customers can both read.' },
        { title: `Made for ${city.name}`, text: city.context },
        { title: 'Support after launch', text: 'Fixes, new pages, and catalogue changes once the site is live.' },
      ],
      faqs: [
        {
          question: `Do you have an office in ${city.name}?`,
          answer: city.officeAnswer,
        },
        {
          question: 'Do you build e-commerce sites?',
          answer: `Yes. E-commerce is part of this service: catalogues, checkout, offers, and order updates for businesses in ${city.name}.`,
        },
        {
          question: 'How long does a website take?',
          answer:
            'A focused business website is often ready in 3–6 weeks. Stores with large catalogues, custom checkout, or many content pages take longer.',
        },
        {
          question: 'Can our team edit the site later?',
          answer:
            'Yes. CMS builds include training so your team can change pages, offers, and posts without a developer for every edit.',
        },
      ],
      ctaTitle: `Need a website or online store in ${city.name}?`,
      ctaText: `Tell us the pages and products you need. We will reply with a sample sitemap and a realistic start date. ${city.meet}`,
      areaServed: place,
      bannerImage: '/assets/Website%20Development.png',
    }
  }

  if (kind === 'software') {
    return {
      slug: `software-development-company-in-${city.slug}`,
      path: `/software-development-company-in-${city.slug}/`,
      navLabel: `Software development in ${city.name}`,
      title: `Software Development Company in ${city.name}`,
      description: `Shribi is a software development company in ${city.name}. We build custom software, ERP, CRM, and business systems for ${city.audience}.`,
      keywords: [
        `software development company in ${city.name}`,
        `custom software development ${city.name}`,
        `ERP development ${city.name}`,
        `CRM development ${city.name}`,
      ],
      eyebrow: `Software Development Company in ${city.name}`,
      h1: 'Software development company in',
      h1Highlight: city.name,
      lead: `Custom software, ERP, CRM, and business systems for companies in ${city.region}.`,
      overviewTag: city.name,
      overviewTitle: `Business systems for teams in ${city.name}`,
      overviewText: `${city.context} This page covers custom software, ERP, CRM, and the operational systems that replace spreadsheets and disconnected tools.`,
      offeringsTag: 'Software and business systems',
      offeringsTitle: `Systems we build for ${city.name}`,
      offeringsIntro: `For ${city.audience} that have outgrown sheets, inboxes, and one-size software.`,
      offerings: offerings(kind, city),
      processTitle: `How a ${city.name} software project runs`,
      processIntro: city.meet,
      process: [
        { title: 'Map the work', text: 'The roles, screens, and reports your team needs in the first release.' },
        { title: 'Prototype', text: 'Clickable flows so stakeholders can correct the process before we build it.' },
        { title: 'Build', text: 'Custom software, ERP, or CRM modules, integrated with the tools you already pay for.' },
        { title: 'Roll out', text: 'Data import, staff training, and a support window after go-live.' },
      ],
      whyTitle: `Why ${city.name} companies choose Shribi`,
      why: [
        { title: 'Systems, not slideware', text: 'Custom software, ERP, and CRM scoped to the workflow you described.' },
        { title: 'Phased releases', text: 'A first version people can use, then the modules that can wait.' },
        { title: `Delivery for ${city.name}`, text: city.context },
        { title: 'Handover your team can run', text: 'Training and admin access so the system does not depend on one vendor call.' },
      ],
      faqs: [
        {
          question: `Do you have an office in ${city.name}?`,
          answer: city.officeAnswer,
        },
        {
          question: 'What kinds of software do you build?',
          answer: `Custom software, ERP, CRM, and related business systems for companies in ${city.name}. Billing, inventory, leads, and internal workflows are typical starting points.`,
        },
        {
          question: 'Can you work with software we already use?',
          answer:
            'Yes. We integrate with existing accounting, payment, and messaging tools when they should stay, and replace the parts that are slowing the team down.',
        },
        {
          question: 'How do you price a custom system?',
          answer:
            'After a short workflow review we quote a first release with a clear module list. Later phases are priced when you choose to build them.',
        },
      ],
      ctaTitle: `Planning custom software, ERP, or CRM in ${city.name}?`,
      ctaText: `Describe the workflow that is stuck in sheets or calls. We will outline a first release. ${city.meet}`,
      areaServed: place,
      bannerImage: '/assets/software-development-banner.png',
    }
  }

  return {
    slug: `mobile-app-development-company-in-${city.slug}`,
    path: `/mobile-app-development-company-in-${city.slug}/`,
    navLabel: `Mobile app development in ${city.name}`,
    title: `Mobile App Development Company in ${city.name}`,
    description: `Shribi is a mobile app development company in ${city.name}. We build Android, iOS, and business mobile apps for ${city.audience}.`,
    keywords: [
      `mobile app development company in ${city.name}`,
      `Android app development ${city.name}`,
      `iOS app development ${city.name}`,
      `business mobile apps ${city.name}`,
    ],
    eyebrow: `Mobile App Development Company in ${city.name}`,
    h1: 'Mobile app development company in',
    h1Highlight: city.name,
    lead: `Android, iOS, and business mobile apps for teams in ${city.region}.`,
    overviewTag: city.name,
    overviewTitle: `Mobile apps for ${city.name} businesses`,
    overviewText: `${city.context} This page covers Android, iOS, and business mobile apps — customer apps and the staff apps that sit on top of your existing system.`,
    offeringsTag: 'Android, iOS, and business apps',
    offeringsTitle: `Apps we build for ${city.name}`,
    offeringsIntro: `For ${city.audience} that need a phone app their customers or field teams will actually open.`,
    offerings: offerings(kind, city),
    processTitle: `How a ${city.name} app project runs`,
    processIntro: city.meet,
    process: [
      { title: 'Scope', text: 'Who uses the app, on which phones, and what the first store release must do.' },
      { title: 'Design', text: 'Screens and flows reviewed on a phone before engineering starts.' },
      { title: 'Build', text: 'Android, iOS, or a shared Flutter or React Native codebase, tied to your APIs.' },
      { title: 'Release', text: 'Device testing, store submission, and a plan for the next version.' },
    ],
    whyTitle: `Why ${city.name} teams build apps with Shribi`,
    why: [
      { title: 'Both stores', text: 'Android and iOS, or a cross-platform app when one codebase is the better plan.' },
      { title: 'Business apps included', text: 'Staff, sales, and field apps, not only consumer storefronts.' },
      { title: `For ${city.name}`, text: city.context },
      { title: 'After the launch', text: 'Crash fixes, OS updates, and the features the first release left for later.' },
    ],
    faqs: [
      {
        question: `Do you have an office in ${city.name}?`,
        answer: city.officeAnswer,
      },
      {
        question: 'Do you build both Android and iOS?',
        answer: `Yes. Android, iOS, and business mobile apps are the scope of this service for ${city.name} clients. We use native or cross-platform builds depending on the product.`,
      },
      {
        question: 'Can the app connect to our current software?',
        answer:
          'Yes. Business apps are planned against the system your office already uses, with logins, roles, and the data staff need in the field.',
      },
      {
        question: 'Do you publish to the app stores?',
        answer:
          'Yes. We prepare the store listings with you and submit Android and iOS builds. Store review time sits with Google and Apple after submission.',
      },
    ],
    ctaTitle: `Need an Android, iOS, or business app in ${city.name}?`,
    ctaText: `Tell us who the app is for and what the first version must do. We will reply with a practical scope. ${city.meet}`,
    areaServed: place,
    bannerImage: '/assets/mobile-app-development.png',
  }
}

export const cityLandingPages: ServiceLandingContent[] = cities.flatMap((city) =>
  serviceOrder
    .filter((kind) => !(city.slug === 'mathura' && kind === 'website'))
    .map((kind) => buildPage(city, kind)),
)

export const locationCityOrder = cities.map((city) => ({
  slug: city.slug,
  name: city.name,
  state: city.state,
}))

export function citySlugFromLanding(slug: string) {
  const marker = '-company-in-'
  const index = slug.indexOf(marker)
  if (index === -1) return null
  return slug.slice(index + marker.length)
}

export function nationalServiceSlug(slug: string) {
  if (slug.startsWith('website-development-company-in-')) return 'website-development-services'
  if (slug.startsWith('software-development-company-in-')) return 'custom-software-development-services'
  if (slug.startsWith('mobile-app-development-company-in-')) return 'mobile-app-development-services'
  return null
}
