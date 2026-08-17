import { createFileRoute } from '@tanstack/react-router'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useState } from 'react'
import { z } from 'zod'
import { Container, PageHero } from '#/components/site'
import { company, offices } from '#/data/site'

const schema = z.object({
  name: z.string().min(2),
  email: z.email(),
  phone: z.string().min(7),
  type: z.string().min(1),
  message: z.string().min(10),
})
export const Route = createFileRoute('/contact')({
  validateSearch: (search: Record<string, unknown>) => ({
    enquiry: typeof search.enquiry === 'string' ? search.enquiry : undefined,
  }),
  head: () => ({
    meta: [
      { title: 'Contact | Mike Chukwudumogu & Co.' },
      {
        name: 'description',
        content:
          'Discuss a valuation, property, management or real estate advisory requirement.',
      },
    ],
  }),
  component: Page,
})
function Page() {
  const search = Route.useSearch()
  const enquiryType = {
    valuation: 'Valuation',
    'property-facilities-management': 'Property & Facilities Management',
    'agency-property-brokerage': 'Agency & Property Brokerage',
    development: 'Development',
    'government-statutory-services': 'Government & Statutory Services',
    research: 'Research',
  }[search.enquiry ?? '']
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'error' | 'success'
  >('idle')
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    if (!schema.safeParse(values).success) {
      setStatus('error')
      return
    }
    setStatus('submitting')
    await new Promise((resolve) => setTimeout(resolve, 500))
    setStatus('success')
    form.reset()
  }
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Contact"
        copy="Tell us how we can assist with your real estate, development, management, brokerage or valuation requirement."
      />
      <section className="section contact-section">
        <Container className="contact-layout">
          <aside className="contact-details">
            <p className="eyebrow">Contact details</p>
            <h2>Professional advice begins with a clear conversation.</h2>
            <a href={`tel:${company.phone.replaceAll(' ', '')}`}>
              <Phone />{' '}
              <span>
                <small>Call us</small>
                {company.phone}
              </span>
            </a>
            <a href={`mailto:${company.email}`}>
              <Mail />{' '}
              <span>
                <small>Email us</small>
                {company.email}
              </span>
            </a>
            <a
              href="https://wa.me/2348033054883"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle />
              <span>
                <small>WhatsApp</small>
                Start a conversation
              </span>
            </a>
            <div>
              <MapPin />
              <span>
                <small>Office</small>
                {company.address}
              </span>
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(offices[0].mapQuery)}`}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin />
              <span>
                <small>Map</small>
                Get directions
              </span>
            </a>
          </aside>
          <form className="contact-form" onSubmit={submit} noValidate>
            <div className="contact-form-header">
              <p className="eyebrow">Send an enquiry</p>
              <h2>How can we help?</h2>
              <p>
                Complete the form and a member of our team will respond to your
                enquiry.
              </p>
              <p className="required-note">
                Fields marked <span aria-hidden="true">*</span> are required.
              </p>
            </div>
            <div className="form-row">
              <label>
                <span>
                  Full name <b aria-hidden="true">*</b>
                </span>
                <input name="name" autoComplete="name" required />
              </label>
              <label>
                <span>
                  Email address <b aria-hidden="true">*</b>
                </span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </label>
            </div>
            <div className="form-row">
              <label>
                <span>
                  Phone number <b aria-hidden="true">*</b>
                </span>
                <input name="phone" type="tel" autoComplete="tel" required />
              </label>
              <label>
                <span>
                  Enquiry type <b aria-hidden="true">*</b>
                </span>
                <select name="type" defaultValue={enquiryType ?? ''} required>
                  <option value="" disabled>
                    Select one
                  </option>
                  {[
                    'Valuation',
                    'Property & Facilities Management',
                    'Agency & Property Brokerage',
                    'Development',
                    'Government & Statutory Services',
                    'Research',
                    'Looking for a Property',
                    'Other',
                  ].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              <span>Company or organisation</span>
              <input name="company" autoComplete="organization" />
            </label>
            <label>
              <span>
                Tell us about your requirement <b aria-hidden="true">*</b>
              </span>
              <textarea name="message" rows={6} required />
            </label>
            {status === 'error' ? (
              <p className="form-error" role="alert">
                Please complete every required field with valid details.
              </p>
            ) : null}
            {status === 'success' ? (
              <p className="form-success" role="status">
                Thank you. Your enquiry has been received. Our team will be in
                touch.
              </p>
            ) : null}
            <button
              className="button button-primary contact-submit"
              type="submit"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'Sending…' : 'Send enquiry'}
            </button>
          </form>
        </Container>
      </section>
      <section className="section contact-map-shell">
        <Container>
          <p className="eyebrow">Our offices</p>
          <h2>A professional presence across four Nigerian cities</h2>
          <div className="office-grid">
            {offices.map((office) => (
              <article key={office.name}>
                <MapPin />
                <h3>{office.name}</h3>
                <address>{office.address}</address>
                {office.representative ? (
                  <p>Branch representative: {office.representative}</p>
                ) : null}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapQuery)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  Get directions
                </a>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
