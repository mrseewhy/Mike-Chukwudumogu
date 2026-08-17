import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import {
  CTASection,
  Container,
  InsightCard,
  PageHero,
  SectionHeading,
} from '#/components/site'
import { insights } from '#/data/site'

export const Route = createFileRoute('/insights/')({
  head: () => ({
    meta: [
      { title: 'Insights | Mike Chukwudumogu & Co.' },
      {
        name: 'description',
        content:
          'Professional perspectives on valuation, property management and development.',
      },
    ],
  }),
  component: Page,
})
function Page() {
  const [category, setCategory] = useState('All')
  const categories = [
    'All',
    'Valuation',
    'Property Management',
    'Development Advisory',
    'Investment',
    'Market Commentary',
  ]
  const visible =
    category === 'All'
      ? insights
      : insights.filter((item) => item.category === category)
  return (
    <>
      <PageHero
        eyebrow="Knowledge"
        title="Insights"
        copy="Professional perspectives on valuation, property management, investment and development for better-informed decisions."
      />
      <section className="section insights-editorial-section">
        <Container>
          <SectionHeading
            eyebrow="From the practice"
            title="Perspective grounded in property experience"
            copy="Practical thinking shaped by professional work and the realities of Nigeria’s property market."
          />
          <div className="insight-filters" aria-label="Filter insights">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={category === item ? 'is-active' : ''}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="insight-grid">
            {visible.map((item, index) => (
              <InsightCard
                key={item.slug}
                insight={item}
                featured={index === 0}
              />
            ))}
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  )
}
