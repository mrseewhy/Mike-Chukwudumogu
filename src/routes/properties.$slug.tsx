import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  Car,
  ChevronLeft,
  ChevronRight,
  Images,
  MapPin,
  Ruler,
  Sofa,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { z } from 'zod'
import {
  Breadcrumbs,
  Container,
  CTASection,
  PropertyCard,
  formatPrice,
} from '#/components/site'
import { properties } from '#/data/site'

export const Route = createFileRoute('/properties/$slug')({
  loader: ({ params }) => {
    const property = properties.find((item) => item.slug === params.slug)
    if (!property) throw notFound()
    return property
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? 'Property'} | Mike Chukwudumogu & Co.` },
      { name: 'description', content: loaderData?.description },
    ],
  }),
  component: Page,
})
function Page() {
  const property = Route.useLoaderData()
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [activeImage, setActiveImage] = useState(0)
  const related = properties
    .filter((item) => item.id !== property.id)
    .slice(0, 3)
  useEffect(() => {
    if (!galleryOpen) return
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setGalleryOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [galleryOpen])
  function showImage(index: number) {
    setActiveImage(index)
    setGalleryOpen(true)
  }
  return (
    <>
      <section className="property-detail-head">
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Properties', to: '/properties' },
              { label: property.title },
            ]}
          />
          <Link to="/properties" className="property-back-link">
            <ArrowLeft size={17} /> Back to all properties
          </Link>
          <div className="property-title">
            <div>
              <div className="property-title-badges">
                <span className="pill">
                  {property.purpose.replace('-', ' ')}
                </span>
                <span className={`status-label status-${property.status}`}>
                  {property.status.replace('-', ' ')}
                </span>
              </div>
              <h1>{property.title}</h1>
              <p>
                <MapPin size={17} />
                {property.location}
              </p>
            </div>
            <strong>{formatPrice(property)}</strong>
          </div>
        </Container>
      </section>
      <section className="gallery">
        <Container>
          <button type="button" onClick={() => showImage(0)}>
            <img src={property.images[0]} alt={property.title} />
          </button>
          <div className="gallery-secondary">
            {property.images.slice(1, 3).map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => showImage(index + 1)}
              >
                <img src={image} alt={`${property.title} view ${index + 2}`} />
              </button>
            ))}
          </div>
          <button
            type="button"
            className="gallery-view-all"
            onClick={() => showImage(0)}
          >
            <Images size={18} /> View all {property.images.length} photos
          </button>
        </Container>
      </section>
      {galleryOpen ? (
        <div className="gallery-lightbox" role="dialog" aria-modal="true">
          <button
            type="button"
            className="gallery-close"
            aria-label="Close gallery"
            onClick={() => setGalleryOpen(false)}
          >
            <X />
          </button>
          <button
            type="button"
            aria-label="Previous image"
            onClick={() =>
              setActiveImage(
                (activeImage - 1 + property.images.length) %
                  property.images.length,
              )
            }
          >
            <ChevronLeft />
          </button>
          <figure>
            <img src={property.images[activeImage]} alt={property.title} />
            <figcaption>
              {activeImage + 1} / {property.images.length}
            </figcaption>
          </figure>
          <button
            type="button"
            aria-label="Next image"
            onClick={() =>
              setActiveImage((activeImage + 1) % property.images.length)
            }
          >
            <ChevronRight />
          </button>
        </div>
      ) : null}
      <section className="section">
        <Container className="property-content">
          <div className="prose-layout">
            <div className="key-facts">
              <span>
                <Building2 />
                {property.propertyType}
                <small>Property type</small>
              </span>
              {property.bedrooms ? (
                <span>
                  <BedDouble />
                  {property.bedrooms}
                  <small>Bedrooms</small>
                </span>
              ) : null}
              {property.bathrooms ? (
                <span>
                  <Bath />
                  {property.bathrooms}
                  <small>Bathrooms</small>
                </span>
              ) : null}
              <span>
                <Car />
                {property.parking}
                <small>Parking</small>
              </span>
              <span>
                <Ruler />
                {property.floorArea}
                <small>Floor area</small>
              </span>
              <span>
                <Sofa />
                {property.furnishing}
                <small>Furnishing</small>
              </span>
            </div>
            <h2>Description</h2>
            <p>{property.description}</p>
            <h2>Features & amenities</h2>
            <ul className="feature-list">
              {property.features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="property-map-placeholder">
              <MapPin />
              <div>
                <h2>Location</h2>
                <p>{property.location}</p>
                <span>{property.locationSummary}</span>
              </div>
            </div>
          </div>
          <Enquiry title={property.title} reference={property.reference} />
        </Container>
      </section>
      <section className="section section-muted">
        <Container>
          <div className="related-properties-heading">
            <p className="eyebrow">You may also consider</p>
            <h2>Related properties</h2>
            <p>Explore other selected opportunities across Lagos.</p>
          </div>
          <div className="property-grid">
            {related.map((item) => (
              <PropertyCard key={item.id} property={item} />
            ))}
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  )
}
function Enquiry({ title, reference }: { title: string; reference: string }) {
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle')
  const enquirySchema = z.object({
    name: z.string().min(2),
    email: z.email(),
    phone: z.string().min(7),
    message: z.string().min(10),
  })

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (
      !enquirySchema.safeParse(Object.fromEntries(new FormData(form))).success
    ) {
      setStatus('error')
      return
    }
    setStatus('success')
    form.reset()
  }

  return (
    <form className="enquiry-card" onSubmit={submit} noValidate>
      <h2>Request an inspection</h2>
      <p>Tell us how to reach you about {title}.</p>
      <p className="property-reference">Property reference: {reference}</p>
      <input type="hidden" name="reference" value={reference} />
      <label>
        <span>Name</span>
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        <span>Phone</span>
        <input name="phone" type="tel" autoComplete="tel" required />
      </label>
      <label>
        <span>Message</span>
        <textarea
          name="message"
          defaultValue={`I would like to enquire about ${title}.`}
          required
        />
      </label>
      {status === 'error' ? (
        <p className="form-error" role="alert">
          Please provide a valid name, email and phone number.
        </p>
      ) : null}
      {status === 'success' ? (
        <p className="form-success" role="status">
          Thank you. Your enquiry has been received. Our team will be in touch.
        </p>
      ) : null}
      <button className="button button-primary" type="submit">
        Send enquiry
      </button>
      <a
        className="button button-secondary"
        href="https://wa.me/2348033054883"
        target="_blank"
        rel="noreferrer"
      >
        Enquire on WhatsApp
      </a>
    </form>
  )
}
