import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import {
  CTASection,
  Container,
  PageHero,
  SectionHeading,
} from '#/components/site'
import { company, services } from '#/data/site'

export const Route = createFileRoute('/about/company-profile')({
  head: () => ({
    meta: [
      { title: 'Company Profile | Mike Chukwudumogu & Co.' },
      {
        name: 'description',
        content:
          'Discover an established Nigerian estate surveying and real estate consultancy firm.',
      },
    ],
  }),
  component: Page,
})
function Page() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Company Profile"
        copy="An established estate surveying and valuation practice serving property owners, investors, businesses and institutions."
      />
      <section className="section company-intro-section">
        <Container className="company-intro-grid">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=82"
            alt="Contemporary professional office environment"
            loading="lazy"
          />
          <div>
            <SectionHeading
              eyebrow="Professional property advice"
              title="A practice built around better property decisions"
            />
            <p>
              Mike Chukwudumogu & Co. is a professional firm of Estate Surveyors
              and Valuers based in Amuwo Odofin, Lagos. The practice supports
              property owners, investors, businesses and institutions with
              clear, independent advice.
            </p>
            <p>
              Our work combines property inspection, relevant market evidence
              and professional judgement to help clients understand value,
              evaluate options and proceed with greater confidence.
            </p>
          </div>
        </Container>
      </section>

      <section className="section company-purpose">
        <Container>
          <div className="purpose-heading">
            <p className="eyebrow">Purpose and direction</p>
            <h2>Clear ambition. Professional delivery.</h2>
          </div>
          <div className="purpose-grid">
            <article>
              <span>Our mission</span>
              <h3>{company.mission}</h3>
              <p>
                We pursue this through disciplined analysis, responsive service
                and advice that remains useful beyond the immediate instruction.
              </p>
            </article>
            <article>
              <span>Our vision</span>
              <h3>{company.vision}</h3>
              <p>
                Every engagement should strengthen trust, protect value and give
                clients greater confidence in their property decisions.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className="section company-values-section">
        <Container>
          <SectionHeading
            eyebrow="What guides us"
            title="Core values reflected in every instruction"
            copy="The principles that shape how we assess property, serve clients and represent the profession."
          />
          <div className="core-values-grid">
            {[
              [
                'Professionalism',
                'High standards in conduct, analysis and delivery.',
              ],
              [
                'Integrity',
                'Independent judgement grounded in facts and transparency.',
              ],
              [
                'Client Focus',
                'Advice shaped around the client’s real objectives.',
              ],
              [
                'Excellence',
                'Careful work with attention to detail and outcome.',
              ],
              [
                'Accountability',
                'Clear ownership, communication and follow-through.',
              ],
              [
                'Market Insight',
                'Local understanding applied to practical decisions.',
              ],
            ].map(([title, copy], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section company-process">
        <Container className="company-process-grid">
          <div>
            <p className="eyebrow">How we work</p>
            <h2>A clear process for consequential property decisions</h2>
            <p>
              Each instruction is approached with structure, professional
              judgement and direct communication from brief to recommendation.
            </p>
          </div>
          <div className="process-list">
            {[
              [
                'Understand the requirement',
                'Clarify the objective, scope and decision the work must support.',
              ],
              [
                'Establish the facts',
                'Inspect, research and assemble the relevant property and market evidence.',
              ],
              [
                'Apply professional judgement',
                'Test the evidence and translate it into a considered professional view.',
              ],
              [
                'Deliver practical direction',
                'Communicate the conclusion clearly and support the next step.',
              ],
            ].map(([title, copy], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section company-expertise">
        <Container>
          <SectionHeading
            eyebrow="Connected expertise"
            title="Professional capability across the property lifecycle"
            copy="Our service areas work together to give clients a more complete view of value, performance, transaction and development."
          />
          <div className="link-list">
            {services.map((service) => (
              <Link
                key={service.slug}
                to="/services/$slug"
                params={{ slug: service.slug }}
              >
                {service.title}
                <ArrowRight size={16} />
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  )
}
