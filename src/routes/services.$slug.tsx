import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import {
  CTASection,
  Container,
  PageHero,
  SectionHeading,
  ServiceCard,
} from '#/components/site'
import { services } from '#/data/site'

export const Route = createFileRoute('/services/$slug')({
  loader: ({ params }) => {
    const service = services.find((item) => item.slug === params.slug)
    if (!service) throw notFound()
    return service
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? 'Service'} | Mike Chukwudumogu & Co.` },
      { name: 'description', content: loaderData?.summary },
    ],
  }),
  component: Page,
})
function Page() {
  const service = Route.useLoaderData()
  const related = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3)
  return (
    <>
      <PageHero
        eyebrow="Professional service"
        title={service.shortTitle}
        copy={service.summary}
      />
      <div className="service-backbar">
        <Container>
          <Link to="/services" className="button button-secondary">
            <ArrowLeft size={17} /> Back to all services
          </Link>
        </Container>
      </div>
      <section className="section service-detail-intro-section">
        <Container className="service-detail">
          <div className="service-detail-main">
            <img
              className="service-detail-image"
              src={service.image}
              alt={`${service.title} professional service`}
            />
            <div className="prose-layout">
              <h2>Informed advice, clearly delivered</h2>
              <p>{service.introduction}</p>
              <h2>Why clients choose this service</h2>
              <p>
                The work is independently considered, grounded in relevant
                evidence and communicated around the decision the client needs
                to make. Where an instruction overlaps other disciplines, the
                firm’s wider property expertise provides useful context.
              </p>
            </div>
          </div>
          <aside className="service-audience-card">
            <p className="eyebrow">Designed for</p>
            <h2>Who this service is for</h2>
            <ul>
              {service.audience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link
              to="/contact"
              search={{ enquiry: service.slug }}
              className="text-link"
            >
              Discuss your requirement <ArrowRight size={16} />
            </Link>
          </aside>
        </Container>
      </section>
      <section className="section service-capabilities-section">
        <Container>
          <SectionHeading
            eyebrow="Key capabilities"
            title={`Focused support within ${service.shortTitle.toLowerCase()}`}
            copy="Each instruction is scoped around the decision, asset and outcome that matter to the client."
          />
          <div className="service-capability-grid">
            {service.capabilities.map((item, index) => (
              <article key={item}>
                <CheckCircle2 aria-hidden="true" />
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="section service-delivery-section">
        <Container className="service-delivery">
          <div>
            <p className="eyebrow">Our approach</p>
            <h2>A disciplined route from brief to practical direction</h2>
          </div>
          <ol>
            {[
              [
                'Define',
                'Clarify the instruction and the decision it must support.',
              ],
              [
                'Investigate',
                'Inspect, research and establish the relevant facts.',
              ],
              ['Evaluate', 'Apply market evidence and professional judgement.'],
              ['Advise', 'Communicate a clear conclusion and the next step.'],
            ].map(([title, copy], index) => (
              <li key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <section className="section related-services-section">
        <Container>
          <SectionHeading
            eyebrow="Connected services"
            title="Related expertise"
          />
          <div className="service-grid compact">
            {related.map((item) => (
              <ServiceCard key={item.slug} service={item} />
            ))}
          </div>
        </Container>
      </section>
      <CTASection
        title={`Discuss ${service.shortTitle.toLowerCase()} with our team.`}
      />
    </>
  )
}
