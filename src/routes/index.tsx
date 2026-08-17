import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  Compass,
  LineChart,
  MapPin,
  Ruler,
} from 'lucide-react'
import { Container, PropertyCard } from '#/components/site'
import { company, properties } from '#/data/site'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Mike Chukwudumogu & Co. | Estate Surveyors & Valuers' },
      {
        name: 'description',
        content:
          'Independent valuation, estate surveying and property advisory services from Mike Chukwudumogu & Co. in Lagos, Nigeria.',
      },
    ],
  }),
  component: Home,
})

const practiceAreas = [
  {
    icon: Ruler,
    number: '01',
    title: 'Valuation',
    copy: 'Independent opinions of value supported by inspection, market evidence and professional analysis.',
  },
  {
    icon: Building2,
    number: '02',
    title: 'Property management',
    copy: 'Structured oversight focused on occupier relationships, asset performance and long-term value.',
  },
  {
    icon: Compass,
    number: '03',
    title: 'Agency & advisory',
    copy: 'Clear guidance for property acquisition, disposal, leasing and strategic real-estate decisions.',
  },
  {
    icon: LineChart,
    number: '04',
    title: 'Market intelligence',
    copy: 'Practical research and evidence that place property decisions in their proper market context.',
  },
]

function Home() {
  return (
    <>
      <section className="mc-hero">
        <video
          className="mc-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=88"
          aria-hidden="true"
        >
          <source
            src="https://videos.pexels.com/video-files/2818535/2818535-hd_1280_720_24fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className="mc-hero-shade" aria-hidden="true" />
        <Container className="mc-hero-layout">
          <div className="mc-hero-copy">
            <p className="mc-kicker">Estate Surveyors & Valuers · Lagos</p>
            <h1>
              <span>Property decisions</span>
              <span>deserve measured</span>
              <span>judgement.</span>
            </h1>
            <p className="mc-hero-lead">
              We provide independent valuation and property advisory services
              that bring clarity to ownership, investment and real-estate
              decisions.
            </p>
            <div className="mc-hero-actions">
              <Link
                to="/contact"
                search={{ enquiry: 'valuation' }}
                className="button mc-button-light"
              >
                Request a valuation <ArrowRight size={17} />
              </Link>
              <Link to="/services" className="mc-text-link-light">
                Explore our services <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <aside className="mc-hero-note">
            <span>Professional clarity</span>
            <p>Inspection. Evidence. Analysis. Advice.</p>
          </aside>
        </Container>
      </section>

      <section className="mc-intro">
        <Container className="mc-intro-grid">
          <div>
            <p className="mc-kicker">Measured value</p>
            <h2>A careful approach to property.</h2>
          </div>
          <div className="mc-intro-copy">
            <p>
              Mike Chukwudumogu & Co. is a professional firm of Estate Surveyors
              and Valuers based in Lagos. We help individuals, businesses and
              institutions understand property value and act with greater
              confidence.
            </p>
            <Link to="/about/company-profile" className="mc-inline-link">
              Learn about the firm <ArrowRight size={16} />
            </Link>
          </div>
        </Container>
      </section>

      <section className="mc-services-section">
        <Container>
          <div className="mc-section-head">
            <div>
              <p className="mc-kicker">Our practice</p>
              <h2>Expertise across the property lifecycle.</h2>
            </div>
            <p>
              Focused professional services for decisions that require clear
              evidence, local context and dependable judgement.
            </p>
          </div>
          <div className="mc-practice-grid">
            {practiceAreas.map((area) => {
              const Icon = area.icon
              return (
                <article key={area.number}>
                  <div className="mc-practice-top">
                    <Icon aria-hidden="true" />
                    <span>{area.number}</span>
                  </div>
                  <h3>{area.title}</h3>
                  <p>{area.copy}</p>
                </article>
              )
            })}
          </div>
          <Link to="/services" className="mc-inline-link mc-services-link">
            View all services <ArrowRight size={16} />
          </Link>
        </Container>
      </section>

      <section className="mc-method-section">
        <Container className="mc-method-grid">
          <div className="mc-method-visual">
            <div className="mc-coordinate">06.4698° N / 03.2826° E</div>
            <div className="mc-plan-mark">
              <Ruler />
            </div>
          </div>
          <div className="mc-method-copy">
            <p className="mc-kicker">How we work</p>
            <h2>Clear process. Defensible advice.</h2>
            <div className="mc-method-list">
              {[
                [
                  '01',
                  'Understand',
                  'Define the asset, purpose and decision the advice must support.',
                ],
                [
                  '02',
                  'Inspect & analyse',
                  'Review the property, relevant evidence and prevailing market context.',
                ],
                [
                  '03',
                  'Advise',
                  'Communicate practical conclusions with clarity and professional care.',
                ],
              ].map(([number, title, copy]) => (
                <article key={number}>
                  <span>{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="mc-properties-section">
        <Container>
          <div className="mc-section-head">
            <div>
              <p className="mc-kicker">Property opportunities</p>
              <h2>Selected properties.</h2>
            </div>
            <p>
              Explore a selection of residential and commercial opportunities,
              presented with the essential information needed for an informed
              first assessment.
            </p>
          </div>
          <div className="property-grid mc-property-grid">
            {properties.slice(0, 3).map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          <Link to="/properties" className="mc-inline-link">
            View all properties <ArrowRight size={16} />
          </Link>
        </Container>
      </section>

      <section className="mc-assurance">
        <Container className="mc-assurance-grid">
          <div>
            <ClipboardCheck aria-hidden="true" />
            <p className="mc-kicker">Professional assurance</p>
            <h2>Independent thinking, grounded in evidence.</h2>
          </div>
          <p>
            Our role is to make complex property questions easier to
            understand—without overstating certainty or losing sight of the
            client's practical objective.
          </p>
        </Container>
      </section>

      <section className="mc-contact-band">
        <Container className="mc-contact-band-inner">
          <div>
            <p className="mc-kicker">Start a conversation</p>
            <h2>Need clarity on a property decision?</h2>
          </div>
          <div>
            <Link
              to="/contact"
              search={{ enquiry: 'valuation' }}
              className="button mc-button-light"
            >
              Discuss your requirement <ArrowRight size={17} />
            </Link>
            <p>
              <MapPin size={15} /> {company.address}
            </p>
          </div>
        </Container>
      </section>
    </>
  )
}
