import { Link, Navigate, useParams } from 'react-router-dom'
import {
  Building2,
  Calendar,
  Check,
  ClipboardList,
  Clock,
  Droplets,
  Footprints,
  Heart,
  Home,
  Key,
  Layers,
  Phone,
  Route,
  Sofa,
  Sparkles,
  Users,
} from 'lucide-react'
import { getServiceBySlug } from '../data/services'
import PageTitle from '../components/ui/PageTitle'
import PageHero from '../components/ui/PageHero'
import FadeIn from '../components/ui/FadeIn'
import ThemeImage from '../components/ui/ThemeImage'
import Button from '../components/ui/Button'
import OtherServicesSlider from '../components/OtherServicesSlider'

const featureIcons = {
  building: Building2,
  users: Users,
  footprints: Footprints,
  clock: Clock,
  sofa: Sofa,
  stairs: Route,
  calendar: Calendar,
  heart: Heart,
  droplets: Droplets,
  layers: Layers,
  sparkles: Sparkles,
  key: Key,
  home: Home,
  clipboard: ClipboardList,
}

const processSteps = [
  {
    step: '01',
    title: 'Book & assess',
    description: 'Share your requirements and receive a clear quote — with a free assessment for larger or commercial jobs.',
  },
  {
    step: '02',
    title: 'Deep clean',
    description: 'Our trained team pre-treats, extracts and refreshes your carpets using professional-grade equipment.',
  },
  {
    step: '03',
    title: 'Fresh finish',
    description: 'Carpets left clean, deodorised and drying efficiently — ready for use with guidance on aftercare.',
  },
]

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  if (!service) return <Navigate to="/services" replace />

  return (
    <>
      <PageTitle title={service.seoTitle} description={service.metaDescription} />
      <PageHero
        image={service.banner}
        eyebrow="Services"
        title={service.title}
        description={service.intro}
      >
        <Button to="/contact">Get a Free Quote</Button>
        <Button to="/services" variant="outline">
          All Services
        </Button>
      </PageHero>

      {/* Overview */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <FadeIn direction="right">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-orange-400/25 via-brand-500/10 to-navy-500/10 sm:-inset-4" />
                <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-navy-900/15">
                  <ThemeImage
                    src={service.image}
                    alt={service.title}
                    className="aspect-[4/3] w-full object-cover sm:aspect-[5/4]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-navy-900/10 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-sm font-bold uppercase tracking-widest text-orange-300">
                      Safe Choice Cleaning
                    </p>
                    <p className="mt-1 font-display text-xl font-bold text-white">{service.tagline}</p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Overview</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
                Professional {service.title.toLowerCase()}{' '}
                <span className="text-orange-500">you can rely on</span>
              </h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600">
                {service.overview.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/contact">Request a Quote</Button>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-navy-800 transition hover:text-brand-600"
                >
                  <Phone className="h-4 w-4" />
                  Speak to our team
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Included</p>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
              What every visit includes
            </h2>
          </FadeIn>

          <FadeIn delay={0.06} className="mx-auto mt-10 max-w-4xl">
            <div className="overflow-hidden rounded-3xl bg-white p-2 shadow-lg shadow-slate-200/60 ring-1 ring-slate-200/80 sm:p-3">
              <ul className="grid gap-2 sm:grid-cols-2">
                {service.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-4 rounded-2xl bg-slate-50/80 px-5 py-5 transition hover:bg-navy-50/80 sm:px-6 sm:py-6"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                    </span>
                    <p className="font-semibold leading-snug text-navy-900">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Coverage</p>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
              Areas we specialise in
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Tailored cleaning for the spaces and situations that matter most for{' '}
              {service.title.toLowerCase()}.
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {service.features.map((feature, i) => {
              const Icon = featureIcons[feature.icon] ?? Sparkles
              const isAccent = i % 2 === 1
              return (
                <FadeIn key={feature.title} delay={i * 0.06}>
                  <article
                    className={`group relative flex h-full flex-col overflow-hidden rounded-3xl p-7 transition duration-300 hover:-translate-y-1 sm:p-8 ${
                      isAccent
                        ? 'bg-gradient-to-br from-orange-50 via-white to-navy-50 shadow-md shadow-orange-500/5 ring-1 ring-orange-200/60 hover:shadow-xl hover:shadow-orange-500/10'
                        : 'bg-white shadow-lg shadow-slate-200/60 ring-1 ring-slate-200/80 hover:shadow-xl hover:ring-navy-200'
                    }`}
                  >
                    <div
                      className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl transition ${
                        isAccent ? 'bg-orange-400/20 group-hover:bg-orange-400/30' : 'bg-navy-400/10 group-hover:bg-navy-400/20'
                      }`}
                    />
                    <span
                      className={`relative inline-flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm ${
                        isAccent
                          ? 'bg-orange-500 text-white shadow-orange-500/25'
                          : 'bg-navy-900 text-orange-400 shadow-navy-900/20'
                      }`}
                    >
                      <Icon className="h-7 w-7" strokeWidth={1.75} />
                    </span>
                    <h3 className="relative mt-6 font-display text-xl font-bold text-navy-900">
                      {feature.title}
                    </h3>
                    <p className="relative mt-3 flex-1 leading-relaxed text-slate-600">
                      {feature.description}
                    </p>
                    <span className="relative mt-6 inline-flex w-fit items-center gap-1 rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-700 ring-1 ring-navy-100">
                      Specialist coverage
                    </span>
                  </article>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="surface-dark surface-dark-grid relative overflow-hidden py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-500/5 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-orange-400">How it works</p>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Simple from booking to finish
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {processSteps.map((item, i) => (
              <FadeIn key={item.step} delay={i * 0.08}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] p-7 backdrop-blur-sm transition duration-300 hover:border-orange-400/30 hover:from-white/15 sm:p-8">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-400/40 to-transparent opacity-0 transition group-hover:opacity-100" />
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 font-display text-lg font-bold text-navy-900 shadow-lg shadow-orange-500/20">
                    {item.step}
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <OtherServicesSlider currentSlug={slug} />
    </>
  )
}
