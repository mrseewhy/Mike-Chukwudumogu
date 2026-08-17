export type Service = {
  slug: string
  title: string
  shortTitle: string
  summary: string
  introduction: string
  image: string
  audience: string[]
  capabilities: string[]
}

export type Property = {
  id: number
  slug: string
  title: string
  purpose: 'sale' | 'rent' | 'short-let'
  status: 'available' | 'under-offer' | 'sold' | 'let'
  price: number
  currency: 'NGN'
  location: string
  city: string
  state: string
  propertyType: string
  bedrooms?: number
  bathrooms?: number
  parking?: number
  floorArea: string
  furnishing: string
  serviceCharge?: string
  reference: string
  locationSummary: string
  description: string
  features: string[]
  images: string[]
  featured: boolean
  demo: true
}

export type Insight = {
  slug: string
  category: string
  title: string
  excerpt: string
  publishedAt: string
  updatedAt?: string
  readingTime: string
  image: string
  author: string
  takeaways: string[]
  sections: { heading: string; paragraphs: string[]; highlight?: string }[]
  serviceSlug: string
  serviceLabel: string
}

export type TeamMember = {
  name: string
  role: string
  image?: string
  focus: string
  credentials?: string
  office?: string
}

export type LeadershipMember = TeamMember & {
  biography: string[]
  education: string[]
  memberships: string[]
  career?: string[]
}

export type BranchRepresentative = {
  name: string
  office: string
  image: string
}

export type Office = {
  name: string
  address: string
  city: string
  mapQuery: string
  representative?: string
}

export type Project = {
  slug: string
  title: string
  summary: string
  description: string
  image: string
  gallery: string[]
}

export const company = {
  name: 'Mike Chukwudumogu & Co.',
  descriptor: 'Estate Surveyors & Valuers',
  established: '',
  tagline: 'Clarity in property. Confidence in value.',
  mission:
    'To provide clear, independent and professionally grounded property advice that helps clients protect value and make confident real-estate decisions.',
  vision:
    'To be a trusted property consultancy recognised for sound judgement, careful analysis and dependable service.',
  phone: '+234 805 352 5224',
  email: 'mccestatesurveyorsandvaluers@yahoo.com',
  address:
    'Flat 4, Block 336, Low Cost Housing Estate, Amuwo Odofin, Lagos, Nigeria',
}

export const offices: Office[] = [
  {
    name: 'Head Office',
    address:
      'Flat 4, Block 336, Low Cost Housing Estate, Amuwo Odofin, Lagos, Nigeria',
    city: 'Amuwo Odofin, Lagos',
    mapQuery:
      'Flat 4 Block 336 Low Cost Housing Estate Amuwo Odofin Lagos Nigeria',
  },
]

export const services: Service[] = [
  {
    slug: 'valuation',
    title: 'Valuation',
    shortTitle: 'Valuation',
    summary:
      'Precise and dependable valuation services backed by professional expertise and market insight.',
    introduction:
      'We empower clients with the evidence they need to make informed property, investment, reporting and statutory decisions.',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=82',
    audience: [
      'Property owners',
      'Investors',
      'Financial institutions',
      'Government and corporate organisations',
    ],
    capabilities: [
      'Land and building valuation',
      'Plant, machinery and equipment valuation',
      'Oil, gas, marine and aviation assets',
      'Telecommunications, power and agricultural assets',
    ],
  },
  {
    slug: 'property-facilities-management',
    title: 'Property & Facilities Management',
    shortTitle: 'Property & Facilities',
    summary:
      'Ownership-minded management aligned with each client’s investment and operational objectives.',
    introduction:
      'We coordinate property performance, building operations and stakeholder relationships to protect long-term value.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=82',
    audience: ['Landlords', 'Institutional owners', 'Investors', 'Occupiers'],
    capabilities: [
      'Lease administration',
      'Integrated facilities management',
      'Client accounting and tenant relations',
      'Smart-building and portfolio management',
    ],
  },
  {
    slug: 'agency-property-brokerage',
    title: 'Agency & Property Brokerage',
    shortTitle: 'Agency & Brokerage',
    summary:
      'Professional transaction support for purchases, sales, leases and property marketing.',
    introduction:
      'We guide clients through property transactions with location insight, structured negotiation and clear market advice.',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=82',
    audience: ['Buyers', 'Sellers', 'Landlords', 'Tenants and occupiers'],
    capabilities: [
      'Purchases, sales and leases',
      'Transaction management',
      'Location analysis and site selection',
      'Property marketing strategy',
    ],
  },
  {
    slug: 'development',
    title: 'Development',
    shortTitle: 'Development',
    summary:
      'End-to-end development support that helps turn property ideas into viable, well-managed projects.',
    introduction:
      'We collaborate with clients from concept to completion, connecting market evidence, project delivery and commercial objectives.',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=82',
    audience: ['Developers', 'Landowners', 'Investors', 'Institutions'],
    capabilities: [
      'Market and feasibility studies',
      'Project management',
      'Property development',
      'Construction management and development consultancy',
    ],
  },
  {
    slug: 'government-statutory-services',
    title: 'Government & Statutory Services',
    shortTitle: 'Government Advisory',
    summary:
      'Professional support on property matters involving government, ratings, tax, acquisition and compensation.',
    introduction:
      'We help corporate and individual clients navigate government and statutory property processes with informed professional advice.',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=82',
    audience: [
      'Property owners',
      'Corporate organisations',
      'Institutions',
      'Public-sector stakeholders',
    ],
    capabilities: [
      'Property ratings',
      'Property tax matters',
      'Acquisitions',
      'Compensation claims',
    ],
  },
  {
    slug: 'research',
    title: 'Research',
    shortTitle: 'Research',
    summary:
      'Reliable market intelligence and tailored research for informed investment planning and strategy.',
    introduction:
      'Our research combines market insight, trend analysis and bespoke investigation to support long-term real-estate decisions.',
    image:
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=82',
    audience: [
      'Investors',
      'Boards and executives',
      'Developers',
      'Public and private institutions',
    ],
    capabilities: [
      'Market intelligence',
      'Property trend analysis',
      'Bespoke research',
      'Investment planning and strategy support',
    ],
  },
]

const propertyImages = [
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80',
]

export const properties: Property[] = [
  {
    id: 1,
    slug: 'contemporary-home-lekki',
    title: 'Contemporary Family Home',
    purpose: 'sale',
    status: 'available',
    price: 385000000,
    currency: 'NGN',
    location: 'Lekki Phase 1, Lagos',
    city: 'Lagos',
    state: 'Lagos',
    propertyType: 'Detached House',
    bedrooms: 5,
    bathrooms: 6,
    parking: 4,
    floorArea: '520 sqm',
    furnishing: 'Partly furnished',
    serviceCharge: 'On request',
    reference: 'POC-RES-001',
    featured: true,
    demo: true,
    description:
      'A generously proportioned contemporary residence designed for comfortable family living. Expansive reception rooms, well-appointed ensuite bedrooms and considered outdoor areas combine with dependable estate infrastructure in a highly connected Lekki address.',
    locationSummary:
      'Lekki Phase 1 offers convenient access to Victoria Island, leading schools, retail destinations and established leisure amenities.',
    features: [
      'Five ensuite bedrooms',
      'Fitted kitchen with pantry',
      'Family lounge',
      'Private compound',
      'Staff quarters',
      'Secure estate access',
    ],
    images: [propertyImages[0], propertyImages[1], propertyImages[4]],
  },
  {
    id: 2,
    slug: 'waterfront-apartment-ikoyi',
    title: 'Waterfront Apartment',
    purpose: 'rent',
    status: 'available',
    price: 28000000,
    currency: 'NGN',
    location: 'Ikoyi, Lagos',
    city: 'Lagos',
    state: 'Lagos',
    propertyType: 'Apartment',
    bedrooms: 3,
    bathrooms: 4,
    parking: 2,
    floorArea: '285 sqm',
    furnishing: 'Unfurnished',
    serviceCharge: '₦6,500,000 / year',
    reference: 'POC-LET-014',
    featured: true,
    demo: true,
    description:
      'A refined waterfront apartment with generous living spaces, excellent natural light and calming views across the lagoon. The residence sits within a professionally managed development suited to executives and families seeking privacy and convenience.',
    locationSummary:
      'The Ikoyi location provides direct connections to Lagos Island business districts, schools, restaurants and private clubs.',
    features: [
      'Waterfront outlook',
      'Three ensuite bedrooms',
      'Swimming pool',
      'Gymnasium',
      'Backup power',
      '24-hour security',
    ],
    images: [propertyImages[1], propertyImages[3], propertyImages[4]],
  },
  {
    id: 3,
    slug: 'commercial-office-victoria-island',
    title: 'Prime Commercial Office',
    purpose: 'rent',
    status: 'under-offer',
    price: 65000000,
    currency: 'NGN',
    location: 'Victoria Island, Lagos',
    city: 'Lagos',
    state: 'Lagos',
    propertyType: 'Office',
    bathrooms: 4,
    parking: 8,
    floorArea: '610 sqm',
    furnishing: 'Fitted',
    serviceCharge: 'On request',
    reference: 'POC-COM-008',
    featured: true,
    demo: true,
    description:
      'A professionally presented office floor configured for modern business operations. Efficient open-plan areas, private offices and meeting rooms are supported by reliable building services and a prominent Victoria Island location.',
    locationSummary:
      'Positioned within Lagos’ principal commercial district, with convenient access to major financial institutions, hotels and transport routes.',
    features: [
      'Fitted office floor',
      'Meeting rooms',
      'Dedicated reception',
      'Passenger lift',
      'Backup power',
      'Eight parking spaces',
    ],
    images: [propertyImages[5], propertyImages[2], propertyImages[3]],
  },
  {
    id: 4,
    slug: 'terrace-home-oniru',
    title: 'Refined Terrace Residence',
    purpose: 'sale',
    status: 'available',
    price: 245000000,
    currency: 'NGN',
    location: 'Oniru, Lagos',
    city: 'Lagos',
    state: 'Lagos',
    propertyType: 'Terrace',
    bedrooms: 4,
    bathrooms: 5,
    parking: 2,
    floorArea: '340 sqm',
    furnishing: 'Unfurnished',
    reference: 'POC-RES-021',
    featured: true,
    demo: true,
    description:
      'A carefully finished terrace residence balancing contemporary design with practical family spaces. The home features bright interiors, ensuite accommodation and secure parking within easy reach of Victoria Island and Lekki.',
    locationSummary:
      'Oniru is a well-connected residential district close to the waterfront, retail centres, restaurants and Victoria Island.',
    features: [
      'Four ensuite bedrooms',
      'Contemporary kitchen',
      'Family lounge',
      'Private terrace',
      'Staff quarters',
      'Controlled access',
    ],
    images: [propertyImages[2], propertyImages[0], propertyImages[4]],
  },
  {
    id: 5,
    slug: 'family-residence-ikeja-gra',
    title: 'Private Family Residence',
    purpose: 'sale',
    status: 'available',
    price: 310000000,
    currency: 'NGN',
    location: 'Ikeja GRA, Lagos',
    city: 'Lagos',
    state: 'Lagos',
    propertyType: 'Detached House',
    bedrooms: 5,
    bathrooms: 5,
    parking: 5,
    floorArea: '680 sqm',
    furnishing: 'Unfurnished',
    reference: 'POC-RES-026',
    featured: true,
    demo: true,
    description:
      'A private detached residence set within the established surroundings of Ikeja GRA. Its spacious layout, mature compound and multiple living areas make it well suited to a family seeking space, accessibility and long-term value.',
    locationSummary:
      'Ikeja GRA combines a quiet residential character with proximity to the airport, business centres, schools and major mainland routes.',
    features: [
      'Private compound',
      'Five bedrooms',
      'Multiple reception rooms',
      'Mature landscaping',
      'Staff accommodation',
      'Ample parking',
    ],
    images: [propertyImages[0], propertyImages[4], propertyImages[2]],
  },
  {
    id: 6,
    slug: 'serviced-apartment-lekki',
    title: 'Serviced City Apartment',
    purpose: 'short-let',
    status: 'available',
    price: 250000,
    currency: 'NGN',
    location: 'Lekki, Lagos',
    city: 'Lagos',
    state: 'Lagos',
    propertyType: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    floorArea: '125 sqm',
    furnishing: 'Fully furnished',
    serviceCharge: 'Included',
    reference: 'POC-SHL-006',
    featured: true,
    demo: true,
    description:
      'A fully serviced two-bedroom apartment created for comfortable short stays in Lekki. Contemporary furnishings, reliable utilities and professional management provide an easy base for business travellers and visiting families.',
    locationSummary:
      'The central Lekki setting offers straightforward access to commercial districts, beaches, restaurants and everyday conveniences.',
    features: [
      'Fully furnished',
      'Housekeeping service',
      'High-speed internet',
      'Backup power',
      'Smart television',
      'Secure parking',
    ],
    images: [propertyImages[3], propertyImages[1], propertyImages[4]],
  },
]

export const testimonials = [
  {
    quote:
      'The team brought clarity, responsiveness and sound professional judgement to a complex property decision.',
    name: 'Corporate Occupier',
    role: 'Commercial property advisory · Lagos',
  },
  {
    quote:
      'Their structured approach helped us understand both the immediate value and long-term potential of the asset.',
    name: 'Private Property Owner',
    role: 'Valuation and asset strategy · Ikoyi',
  },
  {
    quote:
      'Communication was direct, considered and focused on the commercial outcome we needed.',
    name: 'Institutional Investor',
    role: 'Portfolio advisory · Lagos',
  },
  {
    quote:
      'The advice was practical, well considered and presented in a way that made the next steps clear.',
    name: 'Property Investor',
    role: 'Acquisition advisory · Victoria Island',
  },
  {
    quote:
      'We valued the team’s disciplined process and their attention to the commercial realities of the instruction.',
    name: 'Development Client',
    role: 'Development feasibility · Lekki',
  },
  {
    quote:
      'Their market perspective gave us greater confidence at an important point in the decision-making process.',
    name: 'Private Client',
    role: 'Residential property advisory · Lagos',
  },
]

export const insights: Insight[] = [
  {
    slug: 'why-independent-property-valuation-matters',
    category: 'Valuation',
    title: 'Why Independent Property Valuation Matters',
    excerpt:
      'A sound valuation gives owners, lenders and investors a clearer basis for consequential decisions.',
    publishedAt: '2026-07-18',
    updatedAt: '2026-08-04',
    readingTime: '5 min read',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=82',
    author: 'Mike Chukwudumogu & Co. Research',
    takeaways: [
      'The purpose and valuation date must be clearly defined.',
      'Inspection, title information and market evidence all affect reliability.',
      'Independent advice is most valuable before a decision becomes irreversible.',
    ],
    sections: [
      {
        heading: 'Value is specific to a decision',
        paragraphs: [
          'Property value is not a single permanent number. It is an opinion formed for a stated purpose, at a particular date and on defined assumptions. A valuation for secured lending may therefore be framed differently from advice supporting acquisition, insurance or financial reporting.',
          'Clarifying the intended use of the report allows the valuer to select the appropriate basis, investigations and reporting detail. It also helps every stakeholder understand what the conclusion can—and cannot—be used for.',
        ],
      },
      {
        heading: 'Evidence gives the opinion its strength',
        paragraphs: [
          'A defensible valuation brings together physical inspection, legal and occupational information, comparable market evidence and an appropriate methodology. In a market such as Lagos, where transactions may not always be publicly recorded, the quality and interpretation of evidence are especially important.',
          'Professional judgement remains essential, but it should be transparent. A useful report explains the principal assumptions, identifies material limitations and shows how available evidence supports the conclusion.',
        ],
        highlight:
          'A credible valuation does more than state a figure; it makes the reasoning behind that figure understandable.',
      },
      {
        heading: 'Timing can protect optionality',
        paragraphs: [
          'Valuation is frequently commissioned after negotiations are advanced or a funding deadline is close. Earlier instruction gives the client time to assemble documents, resolve inconsistencies and consider the result without unnecessary pressure.',
          'For owners and investors, an early independent view can test an asking price, expose income or title issues and provide a clearer basis for negotiation. For lenders and boards, it contributes to stronger governance around capital decisions.',
        ],
      },
      {
        heading: 'Preparing for a valuation',
        paragraphs: [
          'Clients can improve the process by providing title documents, surveys, leases, tenancy schedules, approved drawings and details of recent expenditure where relevant. Access to every material part of the property should also be arranged.',
          'The objective is not simply a faster inspection. Complete information allows the valuer to understand the asset in context and communicate a conclusion that is more useful to the decision-maker.',
        ],
      },
    ],
    serviceSlug: 'valuation',
    serviceLabel: 'property valuation',
  },
  {
    slug: 'protecting-long-term-property-performance',
    category: 'Property Management',
    title: 'Protecting Long-Term Property Performance',
    excerpt:
      'Property management works best when operations, tenant relationships and asset objectives are aligned.',
    publishedAt: '2026-06-10',
    readingTime: '4 min read',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=82',
    author: 'Mike Chukwudumogu & Co. Research',
    takeaways: [
      'Protect income through disciplined administration.',
      'Treat maintenance as asset protection, not only repair.',
      'Use clear reporting to connect daily operations with ownership objectives.',
    ],
    sections: [
      {
        heading: 'Performance is built through routine decisions',
        paragraphs: [
          'Rental income and capital value are influenced by the quality of everyday management. Timely rent administration, lease compliance, maintenance planning and tenant communication may appear operational, but together they shape the resilience of an asset.',
          'When these responsibilities are informal, small issues accumulate. Records become incomplete, arrears remain unresolved and maintenance becomes reactive rather than planned.',
        ],
      },
      {
        heading: 'Tenant experience and owner objectives are connected',
        paragraphs: [
          'Responsive communication and dependable services support retention, reputation and occupancy. This does not mean accepting every request; it means establishing clear standards, responsibilities and response processes.',
          'A well-managed relationship gives occupiers confidence while protecting the landlord’s contractual and commercial position.',
        ],
        highlight:
          'Good property management protects today’s income while preserving tomorrow’s options.',
      },
      {
        heading: 'Maintenance needs a plan',
        paragraphs: [
          'Preventive maintenance is usually less disruptive and more economical than repeated emergency intervention. Asset registers, service schedules and trusted contractors give owners better visibility over likely costs and operational risk.',
          'Capital works should also be considered in relation to leasing strategy and market position. The right improvement at the right time may reduce vacancy or protect achievable rent.',
        ],
      },
      {
        heading: 'Reporting should lead to action',
        paragraphs: [
          'Management reports are most useful when they connect collections, expenditure, arrears, vacancies and outstanding actions to the owner’s priorities. Volume of information is not a substitute for clarity.',
          'Regular review allows trends to be identified early and turns property management from a reactive service into an active part of asset strategy.',
        ],
      },
    ],
    serviceSlug: 'property-facilities-management',
    serviceLabel: 'property and asset management',
  },
  {
    slug: 'questions-before-a-development-decision',
    category: 'Development Advisory',
    title: 'Questions to Ask Before a Development Decision',
    excerpt:
      'Market fit, delivery constraints and financial assumptions should be tested before committing capital.',
    publishedAt: '2026-05-02',
    readingTime: '6 min read',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=82',
    author: 'Mike Chukwudumogu & Co. Research',
    takeaways: [
      'Test demand before fixing the product.',
      'Model infrastructure, finance and delivery risk honestly.',
      'Keep the exit strategy aligned with likely buyers or occupiers.',
    ],
    sections: [
      {
        heading: 'Is there evidence of demand?',
        paragraphs: [
          'A strong location does not automatically support every form of development. The proposed use, unit mix, specification and price point should respond to identifiable demand rather than assumption.',
          'Comparable schemes, absorption, vacancy and occupier preferences can help establish what the market is accepting. The question is not only whether units can be sold or let, but at what pace and on what terms.',
        ],
      },
      {
        heading: 'What can the site realistically support?',
        paragraphs: [
          'Title, planning, access, ground conditions, utilities and neighbourhood constraints influence both design and viability. These matters should be investigated before a concept becomes too expensive to change.',
          'A larger scheme may appear to produce more revenue, yet additional infrastructure, approvals and delivery time can weaken the commercial result.',
        ],
        highlight:
          'The most attractive concept is not always the most viable development.',
      },
      {
        heading: 'Are the financial assumptions resilient?',
        paragraphs: [
          'Development appraisals should test construction cost, professional fees, finance, taxes, contingencies, programme and sales or letting periods. A single optimistic scenario provides little protection against a changing market.',
          'Sensitivity analysis shows which assumptions matter most and how much movement the project can absorb before returns become unacceptable.',
        ],
      },
      {
        heading: 'How will value be realised?',
        paragraphs: [
          'The exit may involve sale, phased disposal, leasing or long-term retention. Each route influences design, funding, management and marketing decisions from the outset.',
          'Clear development advice connects the site, market, product and delivery strategy so that capital is committed with a more complete understanding of risk and opportunity.',
        ],
      },
    ],
    serviceSlug: 'development',
    serviceLabel: 'development management',
  },
  {
    slug: 'understanding-lagos-commercial-property-value',
    category: 'Market Commentary',
    title: 'Understanding Lagos Commercial Property Value',
    excerpt:
      'Location remains important, but income quality, building performance and occupier demand increasingly shape commercial value.',
    publishedAt: '2026-04-12',
    readingTime: '6 min read',
    image:
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=82',
    author: 'Mike Chukwudumogu & Co. Research',
    takeaways: [
      'Income quality matters as much as headline rent.',
      'Operational reliability affects occupier demand.',
      'Micro-location can produce significant differences within the same district.',
    ],
    sections: [
      {
        heading: 'Commercial value begins with income',
        paragraphs: [
          'For investment property, the amount, security and growth potential of income are central. Lease length, tenant covenant, review provisions, arrears and recoverable outgoings all influence how the market views that income.',
          'Two nearby buildings achieving similar rent may therefore carry different risk and value profiles.',
        ],
      },
      {
        heading: 'Building performance affects demand',
        paragraphs: [
          'Power, access, parking, vertical transportation, security and maintenance standards directly affect the occupier experience in Lagos. Buildings that manage these fundamentals reliably are better positioned to retain tenants and defend rent.',
          'Owners should evaluate operating cost alongside headline performance because inefficient services may reduce net income and marketability.',
        ],
        highlight:
          'A commercial building is valued as both real estate and an operating environment.',
      },
      {
        heading: 'Micro-location remains decisive',
        paragraphs: [
          'Access routes, traffic patterns, visibility and proximity to clients or amenities can create meaningful differences even within Victoria Island, Ikoyi or Lekki. The relevance of each factor depends on the target occupier.',
          'Market evidence should therefore be interpreted with attention to the building and its immediate context rather than applied mechanically across a broad district.',
        ],
      },
      {
        heading: 'Protecting value over time',
        paragraphs: [
          'Owners can strengthen value through disciplined leasing, planned maintenance, accurate records and timely capital improvements. These actions improve the evidence available to buyers, lenders and valuers.',
          'Regular performance reviews help distinguish short-term market pressure from asset-specific issues that management can address.',
        ],
      },
    ],
    serviceSlug: 'research',
    serviceLabel: 'real estate advisory',
  },
  {
    slug: 'what-landlords-should-expect-from-professional-management',
    category: 'Property Management',
    title: 'What Landlords Should Expect from Professional Property Management',
    excerpt:
      'Professional management should provide control, visibility and a consistent standard of service—not simply collect rent.',
    publishedAt: '2026-03-06',
    readingTime: '5 min read',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=82',
    author: 'Mike Chukwudumogu & Co. Research',
    takeaways: [
      'Begin with a written scope and reporting timetable.',
      'Expect documented financial and maintenance controls.',
      'Measure management against asset objectives, not activity alone.',
    ],
    sections: [
      {
        heading: 'A clearly defined mandate',
        paragraphs: [
          'The management instruction should identify responsibilities, approval limits, reporting frequency and how contractors or tenant matters will be handled. Ambiguity creates delays and weakens accountability.',
          'The manager should also understand the owner’s priorities—whether these centre on income, occupancy, repositioning or preparation for disposal.',
        ],
      },
      {
        heading: 'Financial visibility',
        paragraphs: [
          'Owners should receive clear records of rent demanded and collected, arrears, expenditure, service charges and outstanding commitments. Reconciliations and supporting documents should be available and organised.',
          'Reporting should draw attention to exceptions and decisions rather than leaving the client to interpret raw schedules.',
        ],
        highlight:
          'Professional management converts property activity into information an owner can act upon.',
      },
      {
        heading: 'Structured maintenance and procurement',
        paragraphs: [
          'Repairs should follow an understandable process: identification, assessment, approval, execution and confirmation. Larger works require appropriate specifications, competitive procurement and supervision.',
          'This protects both cost and quality while creating a record of how the asset has been maintained.',
        ],
      },
      {
        heading: 'Consistent stakeholder communication',
        paragraphs: [
          'Tenants, contractors and owners need clear communication channels. A professional manager represents the landlord firmly but fairly, keeping commitments visible and escalating important issues early.',
          'The result should be fewer surprises, better records and a property that is managed in line with its commercial purpose.',
        ],
      },
    ],
    serviceSlug: 'property-facilities-management',
    serviceLabel: 'professional property management',
  },
  {
    slug: 'evaluating-property-before-acquisition',
    category: 'Investment',
    title: 'Evaluating a Property Before Acquisition',
    excerpt:
      'A disciplined acquisition review looks beyond appearance and asking price to the legal, physical and commercial realities of the asset.',
    publishedAt: '2026-02-14',
    readingTime: '7 min read',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=82',
    author: 'Mike Chukwudumogu & Co. Research',
    takeaways: [
      'Confirm title and planning position early.',
      'Assess condition, operating costs and future expenditure.',
      'Compare price with both market evidence and the asset’s intended use.',
    ],
    sections: [
      {
        heading: 'Start with the investment objective',
        paragraphs: [
          'The right property depends on what the buyer needs it to achieve. Owner occupation, rental income, redevelopment and long-term appreciation each place different weight on location, configuration, lease structure and timing.',
          'Defining the objective makes the review more focused and reduces the risk of being persuaded by features that do not support the intended outcome.',
        ],
      },
      {
        heading: 'Verify the legal and planning position',
        paragraphs: [
          'Title, survey information, encumbrances, planning approvals and permitted use should be reviewed by the appropriate advisers. Boundaries and documentation should correspond with what is physically inspected.',
          'Where the investment depends on alteration or redevelopment, assumptions about approvals should be tested before the acquisition price is fixed.',
        ],
        highlight:
          'Due diligence is the process of replacing assumptions with evidence.',
      },
      {
        heading: 'Understand physical condition and cost',
        paragraphs: [
          'A property may require immediate repairs, service upgrades or compliance work. These costs affect the true acquisition requirement and the time before occupation or income can begin.',
          'For income-producing assets, service history and operational reliability also influence tenant satisfaction and future expenditure.',
        ],
      },
      {
        heading: 'Test price and exit options',
        paragraphs: [
          'The asking price should be considered against relevant transactions, achievable income, required works and the risk attached to the asset. Negotiation is stronger when supported by evidence rather than broad market impressions.',
          'Finally, the buyer should consider future marketability. A property that serves today’s objective but offers limited flexibility may carry greater long-term risk.',
        ],
      },
    ],
    serviceSlug: 'agency-property-brokerage',
    serviceLabel: 'acquisition and investment advice',
  },
]

export const foundingPartner = {
  name: 'Paul Osaji',
  title: 'Founding Partner',
  credentials: 'FNIVS, RSV, ASA',
  summary:
    'The Founding Partner of Paul Osaji & Co., with extensive professional experience in estate surveying, valuation, development and public-sector leadership.',
  education: [
    'Bachelor of Technology in Estate Management, Rivers State University of Science and Technology (1984)',
  ],
  career: [
    'Fellow, Nigerian Institution of Estate Surveyors and Valuers',
    'Registered Estate Surveyor and Valuer, ESVARBON',
    'Accredited Senior Appraiser, American Society of Appraisers',
    'Member, International Real Estate Federation (FIABCI)',
    'Member, Institute of Directors (IoD)',
  ],
  publicService: [
    'Former Commissioner for Works, Delta State',
    'Former Special Project Director for the construction of Asaba Airport, Delta State',
  ],
}

export const leadership: LeadershipMember[] = [
  {
    name: 'Paul Osaji',
    image: '/images/team/paul-osaji.webp',
    role: 'Founding Partner',
    credentials: 'FNIVS, RSV, ASA',
    focus: 'Firm leadership, valuation and development',
    biography: [
      'Paul Osaji is the Founding Partner of Paul Osaji & Co. and a seasoned Estate Surveyor and Valuer with extensive professional and public-sector leadership experience.',
      'He is a Fellow of the Nigerian Institution of Estate Surveyors and Valuers, a registered Estate Surveyor and Valuer, and an Accredited Senior Appraiser of the American Society of Appraisers.',
    ],
    education: [
      'Bachelor of Technology in Estate Management, Rivers State University of Science and Technology (1984)',
    ],
    memberships: [
      'Fellow, Nigerian Institution of Estate Surveyors and Valuers',
      'Registered Estate Surveyor and Valuer, ESVARBON',
      'Accredited Senior Appraiser, American Society of Appraisers',
      'Member, International Real Estate Federation (FIABCI)',
      'Member, Institute of Directors (IoD)',
    ],
    career: [
      'Former Commissioner for Works, Delta State',
      'Former Special Project Director for the construction of Asaba Airport, Delta State',
    ],
  },
  {
    name: 'Angela Ikade',
    image: '/images/team/angela-ikade.webp',
    role: 'Managing Partner',
    credentials: 'ANIVS, RSV, ASA',
    focus: 'Valuation, advanced valuation and development',
    biography: [
      'Angela Ikade is the Managing Partner of Paul Osaji & Co. and leads the firm while continuing to oversee valuation, advanced valuation and development work.',
      'She joined Paul Osaji & Co. as Head of the Valuation Department and was subsequently appointed Group Head, Valuation, Advanced Valuation and Development.',
    ],
    education: [
      'Bachelor of Science in Estate Management, Obafemi Awolowo University, Ile-Ife (1989)',
    ],
    memberships: [
      'Associate, Nigerian Institution of Estate Surveyors and Valuers',
      'Registered Estate Surveyor and Valuer, ESVARBON',
      'Accredited Senior Appraiser, American Society of Appraisers',
    ],
  },
  {
    name: 'Kevin Ofili',
    image: '/images/team/kevin-ofili.webp',
    role: 'Senior Partner',
    credentials: 'FNIVS, RSV, ASA, MCarb',
    focus: 'Project management, valuation and professional practice',
    biography: [
      'Kevin Ofili is the Senior Partner of Paul Osaji & Co. with professional experience spanning estate management, financial management, project management and valuation.',
      'He is a Fellow of the Nigerian Institution of Estate Surveyors and Valuers, a registered Estate Surveyor and Valuer, and an Accredited Senior Appraiser of the American Society of Appraisers.',
    ],
    education: [
      'Bachelor of Science in Estate Management, Enugu State University of Science and Technology (1997)',
      'Postgraduate Diploma in Financial Management, University of Ibadan (1999)',
      'Master’s degree in Project Management, University of Lagos (2006)',
    ],
    memberships: [
      'Fellow, Nigerian Institution of Estate Surveyors and Valuers',
      'Registered Estate Surveyor and Valuer, ESVARBON',
      'Accredited Senior Appraiser, American Society of Appraisers',
      'Member, Nigerian Institute of Management',
      'Member, African Real Estate Society',
      'Member, Nigerian Institute of Arbitrators',
    ],
  },
]

export const team: TeamMember[] = [
  {
    name: 'Sunday Akande',
    image: '/images/team/sunday-akande.webp',
    role: 'Head, Finance/Accounts',
    focus: 'Finance and client accounting',
  },
  {
    name: 'Mary Osaji',
    image: '/images/team/mary-osaji.webp',
    role: 'Administration',
    focus: 'Administration and operations',
  },
  {
    name: 'Onyedikachi Ndolo',
    image: '/images/team/onyedikachi-ndolo.webp',
    role: 'Property Management',
    focus: 'Property and facilities management',
  },
  {
    name: 'Kingsley Maduagwu',
    image: '/images/team/kingsley-maduagwu.webp',
    role: 'Business Development',
    focus: 'Business development and client relationships',
  },
  {
    name: 'Mobolaji Bolarinwa',
    image: '/images/team/mobolaji-bolarinwa.webp',
    role: 'Human Resources',
    focus: 'People and organisational development',
  },
  {
    name: 'Ifeyinwa Onwuatuogwu',
    image: '/images/team/ifeyinwa-onwuatuogwu.webp',
    role: 'New Project Marketing',
    focus: 'Project positioning and marketing',
  },
  {
    name: 'Daniel Ikechiunor',
    image: '/images/team/daniel-ikechiunor.webp',
    role: 'Valuation',
    focus: 'Property and asset valuation',
  },
  {
    name: 'Chukwuka Ofili',
    image: '/images/team/chukwuka-ofili.webp',
    role: 'Property Development',
    focus: 'Development and project delivery',
  },
]

export const branchRepresentatives: BranchRepresentative[] = [
  {
    name: 'Mary Ojiakor',
    office: 'Ikeja',
    image: '/images/team/mary-ojiakor.webp',
  },
  {
    name: 'Precious Obi',
    office: 'Asaba',
    image: '/images/team/precious-obi.webp',
  },
  {
    name: 'Uzochi Ugwuezumba',
    office: 'Abuja',
    image: '/images/team/uzochi-ugwuezumba.webp',
  },
]

export const projects: Project[] = [
  {
    slug: 'sapphire-garden',
    title: 'Sapphire Garden',
    summary:
      'A serene gated residential development created around secure, modern living.',
    description:
      'Sapphire Garden forms part of Paul Osaji & Co.’s development portfolio. Detailed location, unit, status and availability information will be published after final client verification.',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=82',
    gallery: [],
  },
  {
    slug: 'mosunmolu-mews',
    title: 'Mosunmolu Mews',
    summary:
      'Contemporary residences designed with premium amenities and a considered sense of place.',
    description:
      'Mosunmolu Mews is presented within Paul Osaji & Co.’s project portfolio. Full development information and approved imagery will follow client verification.',
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=82',
    gallery: [],
  },
  {
    slug: 'pocal-park',
    title: 'Pocal Park',
    summary:
      'A residential environment balancing comfort, functionality and everyday community life.',
    description:
      'Pocal Park is one of the developments identified in Paul Osaji & Co.’s current portfolio. Project specifications are pending final approval.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=82',
    gallery: [],
  },
  {
    slug: 'pocal-cypress',
    title: 'Pocal Cypress',
    summary:
      'A Paul Osaji & Co. development project awaiting its full approved public profile.',
    description:
      'Pocal Cypress appears in the firm’s current project portfolio. Location, development status and detailed specifications require confirmation before publication.',
    image:
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1600&q=82',
    gallery: [],
  },
]
