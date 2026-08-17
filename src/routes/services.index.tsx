import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight,
  Building2,
  Landmark,
  LineChart,
  UsersRound,
} from 'lucide-react'
import {
  CTASection,
  Container,
  PageHero,
  SectionHeading,
  ServiceCard,
} from '#/components/site'
import { services } from '#/data/site'

export const Route = createFileRoute('/services/')({
  head: () => ({
    meta: [
      { title: 'Real Estate Services | Mike Chukwudumogu & Co.' },
      {
        name: 'description',
        content:
          'Valuation, property and facilities management, brokerage, development, statutory and research services.',
      },
    ],
  }),
  component: Page,
})
function Page() {
  return (
    <>
      <PageHero
        eyebrow="Our expertise"
        title="Our Services"
        copy="Integrated professional support across the ownership, occupation, transaction, management and development of property assets."
      />
      <section className="section services-intro-section">
        <Container className="services-intro">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=82"
            alt="Contemporary commercial buildings"
          />
          <div>
            <p className="eyebrow">Connected property expertise</p>
            <h2>One practice. A more complete view of your property.</h2>
            <p>
              The best property decisions consider value, performance,
              operations and market position together. Our services are
              structured to provide that wider perspective while remaining
              focused on the outcome each client needs.
            </p>
          </div>
        </Container>
      </section>
      <section className="section services-grid-section">
        <Container>
          <SectionHeading
            eyebrow="What we do"
            title="Expertise across the property lifecycle"
            copy="Specialist advice and delivery for assets at every stage—from assessment and acquisition to operation and optimisation."
          />
          <div className="service-grid">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>
      <section className="section services-audience-section">
        <Container>
          <SectionHeading
            eyebrow="Who we serve"
            title="Advice shaped around the people making the decision"
            copy="We work with private, corporate and institutional clients across a wide range of property objectives."
          />
          <div className="services-audience-grid">
            {[
              {
                icon: Building2,
                title: 'Property Owners',
                copy: 'Protecting value, income and long-term asset performance.',
              },
              {
                icon: LineChart,
                title: 'Investors & Developers',
                copy: 'Testing opportunity, feasibility and commercial direction.',
              },
              {
                icon: Landmark,
                title: 'Banks & Institutions',
                copy: 'Independent evidence for lending, reporting and strategy.',
              },
              {
                icon: UsersRound,
                title: 'Businesses & Occupiers',
                copy: 'Making property support operational and organisational goals.',
              },
            ].map(({ icon: Icon, title, copy }) => (
              <article key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="section services-lifecycle-section">
        <Container className="services-lifecycle">
          <div>
            <p className="eyebrow">Integrated expertise</p>
            <h2>Property decisions rarely sit within one discipline.</h2>
            <p>
              Our breadth allows valuation, operational, transaction and
              development considerations to strengthen one another.
            </p>
          </div>
          <ol>
            {[
              'Assess',
              'Acquire',
              'Develop',
              'Manage',
              'Maintain',
              'Optimise',
            ].map((stage, index) => (
              <li key={stage}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{stage}</strong>
                {index < 5 && <ArrowRight aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <CTASection />
    </>
  )
}
