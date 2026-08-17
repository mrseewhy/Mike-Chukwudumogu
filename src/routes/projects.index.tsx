import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import {
  CTASection,
  Container,
  PageHero,
  SectionHeading,
} from '#/components/site'
import { projects } from '#/data/site'

export const Route = createFileRoute('/projects/')({
  head: () => ({
    meta: [
      { title: 'Projects | Mike Chukwudumogu & Co.' },
      {
        name: 'description',
        content:
          'Explore selected residential development projects from Mike Chukwudumogu & Co.',
      },
    ],
  }),
  component: ProjectsPage,
})

function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Development portfolio"
        title="Projects"
        copy="Selected developments shaped around modern living, dependable delivery and lasting property value."
      />
      <section className="section">
        <Container>
          <SectionHeading
            eyebrow="Our portfolio"
            title="Places designed for how people live"
            copy="Discover projects associated with Mike Chukwudumogu & Co.’s development practice. Detailed project information is published as it is approved."
          />
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.slug}>
                <Link to="/projects/$slug" params={{ slug: project.slug }}>
                  <img src={project.image} alt="" loading="lazy" />
                </Link>
                <div>
                  <p className="eyebrow">Development</p>
                  <h2>{project.title}</h2>
                  <p>{project.summary}</p>
                  <Link
                    to="/projects/$slug"
                    params={{ slug: project.slug }}
                    className="text-link"
                  >
                    View project <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <CTASection
        title="Planning a development?"
        copy="Discuss feasibility, project management, construction management or development consultancy with our team."
      />
    </>
  )
}
