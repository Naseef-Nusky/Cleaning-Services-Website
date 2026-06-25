import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { images } from '../config/images'
import FadeIn from './ui/FadeIn'
import ThemeImage from './ui/ThemeImage'

const benefits = [
  'Eco-friendly cleaning products',
  'Licensed, insured and vetted staff',
  'Clear pricing with no hidden charges',
  'Same-week appointments available',
  'Satisfaction guaranteed on every job',
]

const briefBenefits = [
  'Licensed, insured and vetted staff',
  'Eco-friendly cleaning products',
  'Clear pricing with no hidden charges',
]

export default function About({ brief = false }) {
  const items = brief ? briefBenefits : benefits

  return (
    <section id="about" className={`bg-slate-50 ${brief ? 'py-16 sm:py-20' : 'py-20 sm:py-28'}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
          <FadeIn className="lg:col-start-2 lg:row-start-1">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
              {brief ? 'About Us' : 'Why Choose Us'}
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
              A Local Cleaning Company You Can{' '}
              <span className="text-brand-600">Depend On</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.06} direction="right" className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <div className="relative mx-auto max-w-lg overflow-hidden lg:max-w-none">
              {!brief && (
                <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-orange-400/20 via-navy-500/10 to-transparent sm:-inset-4 lg:-inset-6" />
              )}
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <ThemeImage
                  src={images.about}
                  alt="Why choose Safe Choice Cleaning"
                  className={`w-full object-cover object-[80%_center] sm:object-[75%_center] ${
                    brief ? 'aspect-[4/3] sm:aspect-[5/4]' : 'aspect-square'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="font-display text-xl font-bold text-white">Safe Choice Cleaning</p>
                  <p className="mt-1 text-sm text-orange-300">Consistent results on every visit</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-start-2 lg:row-start-2">
            <p className="text-lg leading-relaxed text-slate-600">
              {brief
                ? 'Safe Choice Cleaning is a locally owned company providing reliable residential and commercial cleaning across the local area. We treat every property with respect and deliver friendly, dependable service you can trust.'
                : 'We use professional equipment and work carefully on every job — whether that is a regular home clean, office maintenance, or a one-off deep clean.'}
            </p>
            <ul className={`space-y-4 ${brief ? 'mt-6' : 'mt-10'}`}>
              {items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="font-medium text-navy-900">{item}</span>
                </li>
              ))}
            </ul>
            {brief && (
              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-1.5 font-semibold text-navy-800 transition hover:text-brand-600"
              >
                Learn more about us
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
