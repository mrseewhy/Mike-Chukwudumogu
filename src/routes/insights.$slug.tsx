import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  Copy,
  Linkedin,
  MessageCircle,
} from 'lucide-react'
import { useState } from 'react'
import { Container, InsightCard } from '#/components/site'
import { insights } from '#/data/site'

export const Route = createFileRoute('/insights/$slug')({
  loader: ({ params }) => {
    const insight = insights.find((item) => item.slug === params.slug)
    if (!insight) throw notFound()
    return insight
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? 'Insight'} | Mike Chukwudumogu & Co.` },
      { name: 'description', content: loaderData?.excerpt },
    ],
  }),
  component: Page,
})
function Page() {
  const insight = Route.useLoaderData()
  const [copied, setCopied] = useState(false)
  const related = insights
    .filter((item) => item.slug !== insight.slug)
    .slice(0, 3)
  async function copyLink() {
    await navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }
  function share(network: 'linkedin' | 'whatsapp') {
    const url = encodeURIComponent(window.location.href)
    const text = encodeURIComponent(insight.title)
    window.open(
      network === 'linkedin'
        ? `https://www.linkedin.com/sharing/share-offsite/?url=${url}`
        : `https://wa.me/?text=${text}%20${url}`,
      '_blank',
      'noopener,noreferrer',
    )
  }
  return (
    <>
      <article className="article">
        <Container>
          <header className="article-header">
            <Link to="/insights" className="back-link">
              <ArrowLeft size={16} /> All insights
            </Link>
            <p className="eyebrow">{insight.category}</p>
            <h1>{insight.title}</h1>
            <p className="article-deck">{insight.excerpt}</p>
            <div className="article-byline">
              <strong>{insight.author}</strong>
              <span>
                <CalendarDays />
                {new Date(insight.publishedAt).toLocaleDateString('en-NG', {
                  dateStyle: 'long',
                })}
              </span>
              {insight.updatedAt ? (
                <span>
                  Updated{' '}
                  {new Date(insight.updatedAt).toLocaleDateString('en-NG', {
                    dateStyle: 'medium',
                  })}
                </span>
              ) : null}
              <span>
                <Clock3 /> {insight.readingTime}
              </span>
            </div>
          </header>
          <img className="article-hero-image" src={insight.image} alt="" />
          <div className="article-layout">
            <aside className="article-share" aria-label="Share this insight">
              <span>Share</span>
              <button type="button" onClick={copyLink}>
                <Copy /> {copied ? 'Copied' : 'Copy link'}
              </button>
              <button type="button" onClick={() => share('linkedin')}>
                <Linkedin /> LinkedIn
              </button>
              <button type="button" onClick={() => share('whatsapp')}>
                <MessageCircle /> WhatsApp
              </button>
            </aside>
            <div className="article-content">
              <aside className="article-takeaways">
                <p className="eyebrow">Key takeaways</p>
                <ul>
                  {insight.takeaways.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </aside>
              <div className="article-body">
                {insight.sections.map((section) => (
                  <section key={section.heading}>
                    <h2>{section.heading}</h2>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {section.highlight ? (
                      <blockquote>{section.highlight}</blockquote>
                    ) : null}
                  </section>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </article>
      <section className="section article-related-section">
        <Container>
          <p className="eyebrow">Continue reading</p>
          <h2>Related insights</h2>
          <div className="insight-grid article-related-grid">
            {related.map((item) => (
              <InsightCard key={item.slug} insight={item} />
            ))}
          </div>
        </Container>
      </section>
      <section className="cta-section insight-cta">
        <Container className="cta-inner">
          <div>
            <p className="eyebrow">Put insight into action</p>
            <h2>Discuss {insight.serviceLabel} with our team.</h2>
            <p>
              Get professional advice shaped around your property and the
              decision you need to make.
            </p>
          </div>
          <Link
            to="/services/$slug"
            params={{ slug: insight.serviceSlug }}
            className="button button-light"
          >
            Explore the service <ArrowRight size={17} />
          </Link>
        </Container>
      </section>
    </>
  )
}
