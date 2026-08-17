import { createFileRoute, Link } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { Container, PageHero, PropertyCard } from '#/components/site'
import { properties } from '#/data/site'

export const Route = createFileRoute('/properties/')({
  head: () => ({
    meta: [
      { title: 'Properties | Mike Chukwudumogu & Co.' },
      {
        name: 'description',
        content:
          'Explore selected residential and commercial property opportunities.',
      },
    ],
  }),
  component: Page,
})
function Page() {
  const [query, setQuery] = useState('')
  const [purpose, setPurpose] = useState('all')
  const [type, setType] = useState('all')
  const [location, setLocation] = useState('all')
  const [bedrooms, setBedrooms] = useState('all')
  const [sort, setSort] = useState('featured')
  const filtered = useMemo(
    () =>
      properties
        .filter((property) => {
          const haystack =
            `${property.title} ${property.location} ${property.propertyType}`.toLowerCase()
          return (
            haystack.includes(query.toLowerCase()) &&
            (purpose === 'all' || property.purpose === purpose) &&
            (type === 'all' || property.propertyType === type) &&
            (location === 'all' || property.location === location) &&
            (bedrooms === 'all' || (property.bedrooms ?? 0) >= Number(bedrooms))
          )
        })
        .sort((a, b) => {
          if (sort === 'price-low') return a.price - b.price
          if (sort === 'price-high') return b.price - a.price
          if (sort === 'newest') return b.id - a.id
          return Number(b.featured) - Number(a.featured)
        }),
    [query, purpose, type, location, bedrooms, sort],
  )
  const clear = () => {
    setQuery('')
    setPurpose('all')
    setType('all')
    setLocation('all')
    setBedrooms('all')
    setSort('featured')
  }
  const hasFilters =
    query !== '' ||
    purpose !== 'all' ||
    type !== 'all' ||
    location !== 'all' ||
    bedrooms !== 'all' ||
    sort !== 'featured'
  return (
    <>
      <PageHero
        eyebrow="Property"
        title="Properties"
        copy="Explore selected residential and commercial property opportunities supported by informed local market knowledge."
      />
      <section className="section properties-search-section">
        <Container>
          <div className="properties-intro">
            <p className="eyebrow">Selected opportunities</p>
            <h2>Residential and commercial property across Lagos</h2>
            <p>
              Search current opportunities by location, property type and the
              way you intend to occupy or invest.
            </p>
          </div>
          <div className="purpose-tabs" aria-label="Filter by purpose">
            {[
              ['all', 'All properties'],
              ['sale', 'For sale'],
              ['rent', 'For rent'],
              ['short-let', 'Short let'],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={purpose === value ? 'is-active' : ''}
                aria-pressed={purpose === value}
                onClick={() => setPurpose(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="filters">
            <label>
              <span>Keyword</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Location or property"
              />
            </label>
            <label>
              <span>Property type</span>
              <select
                value={type}
                onChange={(event) => setType(event.target.value)}
              >
                <option value="all">All types</option>
                {[...new Set(properties.map((item) => item.propertyType))].map(
                  (item) => (
                    <option key={item}>{item}</option>
                  ),
                )}
              </select>
            </label>
            <label>
              <span>Location</span>
              <select
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              >
                <option value="all">All locations</option>
                {[...new Set(properties.map((item) => item.location))].map(
                  (item) => (
                    <option key={item}>{item}</option>
                  ),
                )}
              </select>
            </label>
            <label>
              <span>Bedrooms</span>
              <select
                value={bedrooms}
                onChange={(event) => setBedrooms(event.target.value)}
              >
                <option value="all">Any</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
              </select>
            </label>
            <label>
              <span>Sort by</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to high</option>
                <option value="price-high">Price: High to low</option>
                <option value="newest">Newest</option>
              </select>
            </label>
          </div>
          {hasFilters ? (
            <div className="active-filters" aria-label="Active filters">
              <span>Active filters</span>
              {query ? (
                <button type="button" onClick={() => setQuery('')}>
                  Keyword: {query} ×
                </button>
              ) : null}
              {purpose !== 'all' ? (
                <button type="button" onClick={() => setPurpose('all')}>
                  {purpose.replace('-', ' ')} ×
                </button>
              ) : null}
              {type !== 'all' ? (
                <button type="button" onClick={() => setType('all')}>
                  {type} ×
                </button>
              ) : null}
              {location !== 'all' ? (
                <button type="button" onClick={() => setLocation('all')}>
                  {location} ×
                </button>
              ) : null}
              {bedrooms !== 'all' ? (
                <button type="button" onClick={() => setBedrooms('all')}>
                  {bedrooms}+ bedrooms ×
                </button>
              ) : null}
              <button type="button" className="clear-all" onClick={clear}>
                Clear all
              </button>
            </div>
          ) : null}
          <div className="results-header">
            <h2>
              {filtered.length}{' '}
              {filtered.length === 1 ? 'property' : 'properties'} found
            </h2>
          </div>
          {filtered.length ? (
            <div className="property-grid">
              {filtered.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No properties match your search</h2>
              <p>
                Try adjusting your filters or contact our team with your
                requirement.
              </p>
              <button
                type="button"
                className="button button-primary"
                onClick={clear}
              >
                Clear filters
              </button>
              <Link
                to="/contact"
                search={{ enquiry: undefined }}
                className="button button-secondary"
              >
                Tell us what you’re looking for
              </Link>
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
