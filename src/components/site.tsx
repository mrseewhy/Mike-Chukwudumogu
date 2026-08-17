import { Link, useRouterState } from '@tanstack/react-router'
import {
  ArrowRight,
  BarChart3,
  Bath,
  BedDouble,
  Building2,
  CalendarDays,
  Car,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Menu,
  HardHat,
  KeyRound,
  MapPin,
  Phone,
  Settings2,
  TrendingUp,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { Insight, Property, Service } from '#/data/site'
import { company, services } from '#/data/site'

export function Container({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={`site-container ${className}`}>{children}</div>
}

const nav = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Properties', to: '/properties' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
] as const

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const mobileToggleRef = useRef<HTMLButtonElement>(null)
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (open) {
        setOpen(false)
        mobileToggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [open])
  return (
    <>
      <div className="contact-strip">
        <Container className="contact-strip-inner">
          <span>Estate Surveyors & Valuers · Lagos, Nigeria</span>
          <a href={`tel:${company.phone.replaceAll(' ', '')}`}>
            <Phone size={14} /> {company.phone}
          </a>
        </Container>
      </div>
      <header className="site-header">
        <Container className="header-inner">
          <Link
            to="/"
            className="brand"
            aria-label="Mike Chukwudumogu and Company home"
          >
            <span className="brand-monogram" aria-hidden="true">
              MC
            </span>
            <span className="brand-copy">
              <strong>Mike Chukwudumogu & Co.</strong>
              <small>Estate Surveyors & Valuers</small>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <Link
              to="/"
              className={`nav-link ${pathname === '/' ? 'is-active' : ''}`}
            >
              Home
            </Link>
            <Link
              to="/about/company-profile"
              className={
                pathname.startsWith('/about')
                  ? 'nav-link is-active'
                  : 'nav-link'
              }
            >
              About
            </Link>
            {nav.slice(1).map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`nav-link ${pathname === item.to || (item.to !== '/' && pathname.startsWith(item.to)) ? 'is-active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            to="/contact"
            search={{ enquiry: 'valuation' }}
            className="button button-primary header-cta"
          >
            Request a Valuation
          </Link>
          <button
            ref={mobileToggleRef}
            className="mobile-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            <span className="sr-only">Toggle navigation</span>
            {open ? <X /> : <Menu />}
          </button>
        </Container>
        {open ? (
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            <Link to="/" onClick={() => setOpen(false)}>
              Home
            </Link>
            <Link to="/about/company-profile" onClick={() => setOpen(false)}>
              Company Profile
            </Link>
            {nav.slice(1).map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              search={{ enquiry: 'valuation' }}
              onClick={() => setOpen(false)}
            >
              Request a Valuation
            </Link>
          </nav>
        ) : null}
      </header>
    </>
  )
}

export function TestimonialCarousel({
  items,
}: {
  items: { quote: string; name: string; role: string }[]
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(0)

  function move(direction: -1 | 1) {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' })
    setPosition((value) =>
      Math.max(0, Math.min(items.length - 1, value + direction)),
    )
  }

  return (
    <div className="testimonial-carousel" aria-label="Client perspectives">
      <div className="testimonial-track" ref={trackRef}>
        {items.map((item) => (
          <blockquote key={item.name}>
            <p>“{item.quote}”</p>
            <footer>
              <strong>{item.name}</strong>
              <span>{item.role}</span>
            </footer>
          </blockquote>
        ))}
      </div>
      <div className="carousel-controls">
        <button
          type="button"
          aria-label="Previous testimonials"
          onClick={() => move(-1)}
          disabled={position === 0}
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          aria-label="Next testimonials"
          onClick={() => move(1)}
          disabled={position === items.length - 1}
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container className="footer-grid">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-monogram" aria-hidden="true">
              MC
            </span>
            <span className="brand-copy">
              <strong>{company.name}</strong>
              <small>{company.descriptor}</small>
            </span>
          </Link>
          <p>
            Independent property advice shaped by professional judgement,
            careful analysis and a clear understanding of value.
          </p>
        </div>
        <div>
          <h2>Company</h2>
          <Link to="/about/company-profile">Company Profile</Link>
          <Link to="/properties">Properties</Link>
          <Link to="/insights">Insights</Link>
          <Link to="/contact" search={{ enquiry: undefined }}>
            Contact
          </Link>
        </div>
        <div>
          <h2>Services</h2>
          {services.slice(0, 4).map((service) => (
            <Link
              key={service.slug}
              to="/services/$slug"
              params={{ slug: service.slug }}
            >
              {service.shortTitle}
            </Link>
          ))}
        </div>
        <div>
          <h2>Contact</h2>
          <p>{company.address}</p>
          <a href={`tel:${company.phone.replaceAll(' ', '')}`}>
            {company.phone}
          </a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </div>
      </Container>
      <Container className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {company.name}
        </span>
        <span>{company.tagline}</span>
      </Container>
    </footer>
  )
}

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = 'left',
}: {
  eyebrow?: string
  title: string
  copy?: string
  align?: 'left' | 'center'
}) {
  return (
    <div
      className={`section-heading ${align === 'center' ? 'text-center' : ''}`}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {copy ? <p>{copy}</p> : null}
    </div>
  )
}

export function PageHero({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string
  title: string
  copy: string
}) {
  return (
    <section className="page-hero">
      <Container>
        <nav className="page-hero-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>{eyebrow}</span>
        </nav>
        <h1>{title}</h1>
        <p>{copy}</p>
      </Container>
    </section>
  )
}

export function CTASection({
  title = 'Make your next property decision with greater clarity.',
  copy = 'Speak with our team about valuation, management, agency or development advice.',
}: {
  title?: string
  copy?: string
}) {
  return (
    <section className="cta-section">
      <Container className="cta-inner">
        <div>
          <p className="eyebrow">Start a conversation</p>
          <h2>{title}</h2>
          <p>{copy}</p>
        </div>
        <Link
          to="/contact"
          search={{ enquiry: undefined }}
          className="button button-light"
        >
          Speak With an Expert <ArrowRight size={17} />
        </Link>
      </Container>
    </section>
  )
}

export function ServiceCard({ service }: { service: Service }) {
  const icons = {
    valuation: BarChart3,
    'property-facilities-management': Settings2,
    'agency-property-brokerage': KeyRound,
    development: HardHat,
    'government-statutory-services': Building2,
    research: TrendingUp,
  }
  const Icon = icons[service.slug as keyof typeof icons]
  return (
    <article className="service-card">
      <div className="service-card-top">
        <span className="service-card-icon" aria-hidden="true">
          <Icon />
        </span>
        <span className="service-number">
          0{services.findIndex((item) => item.slug === service.slug) + 1}
        </span>
      </div>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <Link to="/services/$slug" params={{ slug: service.slug }}>
        Explore service <ArrowRight size={16} />
      </Link>
    </article>
  )
}

export function InsightCard({
  insight,
  featured = false,
}: {
  insight: Insight
  featured?: boolean
}) {
  return (
    <article className={`insight-card ${featured ? 'is-featured' : ''}`}>
      <Link
        to="/insights/$slug"
        params={{ slug: insight.slug }}
        className="insight-card-image"
        aria-label={`Read ${insight.title}`}
      >
        <img src={insight.image} alt="" loading="lazy" />
      </Link>
      <div className="insight-card-content">
        <span className="insight-category">{insight.category}</span>
        <h2>
          <Link to="/insights/$slug" params={{ slug: insight.slug }}>
            {insight.title}
          </Link>
        </h2>
        <p>{insight.excerpt}</p>
        <div className="insight-meta">
          <span>
            <CalendarDays />
            {new Date(insight.publishedAt).toLocaleDateString('en-NG', {
              dateStyle: 'medium',
            })}
          </span>
          <span>
            <Clock3 /> {insight.readingTime}
          </span>
        </div>
        <Link to="/insights/$slug" params={{ slug: insight.slug }}>
          Read insight <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  )
}

export function formatPrice(property: Property) {
  return `${new Intl.NumberFormat('en-NG', { style: 'currency', currency: property.currency, maximumFractionDigits: 0 }).format(property.price)}${property.purpose === 'rent' ? ' / year' : property.purpose === 'short-let' ? ' / night' : ''}`
}

export function PropertyCard({
  property,
  showImage = true,
}: {
  property: Property
  showImage?: boolean
}) {
  return (
    <article className="property-card">
      {showImage ? (
        <Link
          to="/properties/$slug"
          params={{ slug: property.slug }}
          className="property-image"
        >
          <img src={property.images[0]} alt={property.title} loading="lazy" />
          <span>{property.purpose.replace('-', ' ')}</span>
          <small className={`property-status status-${property.status}`}>
            {property.status.replace('-', ' ')}
          </small>
        </Link>
      ) : (
        <div className="property-card-kicker">
          <span>{property.purpose.replace('-', ' ')}</span>
          <span>0{property.id}</span>
        </div>
      )}
      <div className="property-card-body">
        <p className="property-location">
          <MapPin size={15} /> {property.location}
        </p>
        <h3>
          <Link to="/properties/$slug" params={{ slug: property.slug }}>
            {property.title}
          </Link>
        </h3>
        <strong>{formatPrice(property)}</strong>
        <div className="property-facts">
          {property.bedrooms ? (
            <span>
              <BedDouble /> {property.bedrooms} beds
            </span>
          ) : null}
          {property.bathrooms ? (
            <span>
              <Bath /> {property.bathrooms} baths
            </span>
          ) : null}
          <span aria-label={`${property.parking} parking spaces`}>
            <Car /> {property.parking}
          </span>
        </div>
        <Link
          to="/properties/$slug"
          params={{ slug: property.slug }}
          className="property-card-link"
        >
          View property <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  )
}

export function Breadcrumbs({
  items,
}: {
  items: { label: string; to?: string }[]
}) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      {items.map((item, index) => (
        <span key={item.label}>
          {index ? ' / ' : ''}
          {item.to ? <Link to={item.to}>{item.label}</Link> : item.label}
        </span>
      ))}
    </nav>
  )
}

export function NotFoundBlock({
  title = 'We could not find that page.',
}: {
  title?: string
}) {
  return (
    <section className="empty-state">
      <h1>{title}</h1>
      <p>The page may have moved, or the link may be incorrect.</p>
      <Link to="/" className="button button-primary">
        Return home
      </Link>
    </section>
  )
}
