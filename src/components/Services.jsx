import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { services } from '../data/services'
import FadeIn from './ui/FadeIn'
import ThemeImage from './ui/ThemeImage'

export default function Services({ limit, showViewAll = false, columns = 3, imageAfterTitle = false }) {
  const items = limit ? services.slice(0, limit) : services
  const gridClass =
    columns === 2
      ? 'mt-14 grid gap-6 sm:grid-cols-2'
      : 'mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'

  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
            What We Offer
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Carpet cleaning for homes and businesses — carried out by the same reliable local team.
          </p>
        </FadeIn>

        <div className={gridClass}>
          {items.map((service, i) => (
            <FadeIn key={service.slug} delay={i * 0.06}>
              <Link
                to={`/services/${service.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition hover:-translate-y-1 hover:border-navy-200 hover:shadow-xl"
              >
                {imageAfterTitle && (
                  <div className="px-6 pt-6 lg:hidden">
                    <h3 className="font-display text-xl font-bold text-navy-900">{service.title}</h3>
                  </div>
                )}
                <div className="relative h-52 overflow-hidden sm:h-56">
                  <ThemeImage
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3
                    className={`font-display text-xl font-bold text-navy-900 ${
                      imageAfterTitle ? 'hidden lg:block' : ''
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.tagline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy-700 group-hover:text-brand-600">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        {showViewAll && (
          <FadeIn className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center font-semibold text-navy-800 hover:text-brand-600"
            >
              View all services →
            </Link>
          </FadeIn>
        )}
      </div>
    </section>
  )
}
