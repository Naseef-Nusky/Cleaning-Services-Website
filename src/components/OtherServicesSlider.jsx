import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { services } from '../data/services'
import FadeIn from './ui/FadeIn'
import ThemeImage from './ui/ThemeImage'

function ServiceSlide({ service }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="group flex h-full w-[85vw] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-200/50 transition hover:-translate-y-1 hover:border-navy-200 hover:shadow-xl sm:w-[320px] lg:w-[calc((100%-3rem)/3)] lg:max-w-none"
    >
      <div className="relative h-44 overflow-hidden sm:h-48">
        <ThemeImage
          src={service.image}
          alt={service.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg font-bold text-navy-900">{service.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{service.tagline}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy-700 group-hover:text-brand-600">
          Learn more
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}

export default function OtherServicesSlider({ currentSlug }) {
  const trackRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const otherServices = services.filter((s) => s.slug !== currentSlug)

  const updateScrollState = () => {
    const el = trackRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 8)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
  }

  const scroll = (direction) => {
    const el = trackRef.current
    if (!el) return
    const amount = direction === 'next' ? el.clientWidth * 0.85 : -el.clientWidth * 0.85
    el.scrollBy({ left: amount, behavior: 'smooth' })
  }

  useEffect(() => {
    updateScrollState()
    window.addEventListener('resize', updateScrollState)
    return () => window.removeEventListener('resize', updateScrollState)
  }, [currentSlug])

  if (otherServices.length === 0) return null

  return (
    <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
              Explore More
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
              Other Services
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scroll('prev')}
              disabled={!canScrollLeft}
              aria-label="Previous services"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-800 shadow-sm transition hover:border-navy-300 hover:bg-navy-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll('next')}
              disabled={!canScrollRight}
              aria-label="Next services"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-800 shadow-sm transition hover:border-navy-300 hover:bg-navy-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <div
            ref={trackRef}
            onScroll={updateScrollState}
            className="mt-10 flex gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {otherServices.map((service) => (
              <ServiceSlide key={service.slug} service={service} />
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="mt-8 text-center sm:hidden">
          <Link to="/services" className="font-semibold text-navy-800 hover:text-brand-600">
            View all services →
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}
