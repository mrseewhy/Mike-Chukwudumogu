import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Breadcrumbs, CTASection, Container } from '#/components/site'
import { projects } from '#/data/site'

export const Route = createFileRoute('/projects/$slug')({
  loader: ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug)
    if (!project) throw notFound()
    return project
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.title ?? 'Project'} | Mike Chukwudumogu & Co.`,
      },
      { name: 'description', content: loaderData?.summary },
    ],
  }),
  component: ProjectPage,
})

function ProjectPage() {
  const project = Route.useLoaderData()
  const related = projects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3)
  return (
    <>
      <section className="project-detail-hero">
        <img src={project.image} alt="" />
        <div className="project-detail-overlay" />
        <Container className="project-detail-copy">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Projects', to: '/projects' },
              { label: project.title },
            ]}
          />
          <p className="eyebrow">Development portfolio</p>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
        </Container>
      </section>
      <section className="section">
        <Container className="project-detail-layout">
          <div>
            <Link to="/projects" className="back-link">
              <ArrowLeft size={16} /> All projects
            </Link>
            <h2>Project overview</h2>
            <p>{project.description}</p>
          </div>
          <aside>
            <p className="eyebrow">Development services</p>
            <h2>From concept to completion</h2>
            <p>
              Our development practice combines feasibility, project management,
              construction management and market insight.
            </p>
            <Link
              to="/services/$slug"
              params={{ slug: 'development' }}
              className="text-link"
            >
              Explore development services <ArrowRight size={16} />
            </Link>
          </aside>
        </Container>
      </section>
      <section className="section section-muted">
        <Container>
          <p className="eyebrow">More projects</p>
          <div className="project-related-grid">
            {related.map((item) => (
              <Link
                key={item.slug}
                to="/projects/$slug"
                params={{ slug: item.slug }}
              >
                <img src={item.image} alt="" loading="lazy" />
                <strong>{item.title}</strong>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <CTASection title="Let’s discuss your next development." />
    </>
  )
}
