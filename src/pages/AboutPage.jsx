import { Check, Leaf, Shield, Sparkles, Target } from 'lucide-react'
import PageTitle from '../components/ui/PageTitle'
import PageHero from '../components/ui/PageHero'
import FadeIn from '../components/ui/FadeIn'
import ThemeImage from '../components/ui/ThemeImage'
import Button from '../components/ui/Button'
import { images } from '../config/images'

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'Our mission is to deliver spotless and hygienic environments through trained specialists, professional equipment, eco-conscious cleaning solutions, and clear communication. We aim to provide every customer with a service they can rely on, no matter the size of the job.',
  },
  {
    icon: Shield,
    title: 'Licensed & Insured Team',
    text: 'Every member of our team is fully insured, carefully vetted, and professionally trained to deliver exceptional results. We maintain high standards of safety and accountability, giving our customers complete confidence when choosing Safe Choice Cleaning.',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly Approach',
    text: 'We believe cleaning should be effective without compromising the health of families, pets, employees, or the environment. That is why we use environmentally responsible products whenever possible, helping to create safer and healthier spaces for everyone.',
  },
  {
    icon: Sparkles,
    title: 'Attention to Detail',
    text: 'Our team takes pride in delivering thorough cleaning services with consistent results. From high-traffic commercial premises to family homes, we focus on the details that make a noticeable difference.',
  },
]

const reasons = [
  {
    title: 'Transparent Pricing',
    text: 'Clear quotations with no hidden fees or unexpected charges.',
  },
  {
    title: 'Flexible Scheduling',
    text: 'Appointments available during weekdays, evenings, and weekends to suit your schedule.',
  },
  {
    title: 'Fast Response Times',
    text: 'Same-week availability for urgent cleaning requirements whenever possible.',
  },
  {
    title: 'Customer Satisfaction',
    text: 'We stand behind the quality of our work and strive to ensure every customer is completely satisfied.',
  },
  {
    title: 'Professional Equipment',
    text: 'Modern cleaning tools and proven techniques designed to deliver excellent results.',
  },
  {
    title: 'Friendly Local Service',
    text: 'A dedicated team that genuinely cares about maintaining long-term relationships with our customers.',
  },
  {
    title: 'Residential & Commercial Expertise',
    text: 'From private homes to offices and business premises, we tailor our cleaning services to meet individual requirements.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageTitle
        title="About Us | Safe Choice Cleaning"
        description="Locally owned residential and commercial cleaning across the local area. Licensed, insured and committed to quality."
      />
      <PageHero
        image={images.banners.about}
        eyebrow="About Us"
        title="Reliable Cleaning You Can Trust"
        description="Safe Choice Cleaning brings professional standards, eco-friendly products and a team you can rely on — for homes and workplaces alike."
      >
        <Button to="/contact">Get a Free Quote</Button>
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
            <FadeIn className="lg:col-start-2 lg:row-start-1">
              <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Who We Are</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
                A Local Cleaning Company You Can{' '}
                <span className="text-brand-600">Depend On</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.06} direction="right" className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
              <div className="relative mx-auto max-w-lg overflow-hidden lg:max-w-none">
                <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-orange-400/20 via-navy-500/10 to-transparent sm:-inset-4 lg:-inset-6" />
                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                  <ThemeImage
                    src={images.about}
                    alt="Why choose Safe Choice Cleaning"
                    className="aspect-[4/3] w-full object-cover object-[80%_center] sm:aspect-[5/4] sm:object-[75%_center]"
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
              <div className="space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                <p>
                  Safe Choice Cleaning is a locally owned and operated cleaning company providing
                  reliable residential and commercial cleaning services across the local area. We are
                  committed to delivering consistently high standards while providing friendly,
                  dependable service that our customers can trust.
                </p>
                <p>
                  Whether you need regular home cleaning, office maintenance, deep cleaning, carpet
                  cleaning, or an end-of-tenancy service, our experienced team approaches every job
                  with care, professionalism, and attention to detail.
                </p>
                <p>
                  We understand that inviting someone into your home or workplace requires trust. That
                  is why we treat every property with respect, work carefully around your belongings,
                  and never cut corners. Homeowners, landlords and businesses continue to choose us
                  for our reliability, quality workmanship and commitment to customer satisfaction.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
              What We Stand For
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Built on Trust & Quality
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              At Safe Choice Cleaning, we believe that great cleaning is about more than appearance.
              A clean environment contributes to comfort, wellbeing, productivity, and peace of mind.
              Everything we do is guided by professionalism, honesty, and a genuine commitment to
              exceeding expectations.
            </p>
          </FadeIn>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:gap-8">
            {values.map((item, i) => {
              const Icon = item.icon
              return (
                <FadeIn key={item.title} delay={i * 0.06}>
                  <div className="group relative h-full overflow-hidden rounded-2xl bg-slate-50 p-8 transition hover:bg-navy-50/50 sm:p-9">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600 transition group-hover:bg-orange-500 group-hover:text-white">
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-6 font-display text-xl font-bold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-slate-600">{item.text}</p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
              Why Choose Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Why Local Customers Choose Us
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              From your first enquiry to the completion of the job, we aim to provide a smooth and
              professional experience. Our customers value the reliability, flexibility, and personal
              service that come with working with a trusted local company.
            </p>
          </FadeIn>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:gap-x-12 lg:gap-y-10">
            {reasons.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.05}>
                <div className="flex gap-4">
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy-900">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-slate-600">{item.text}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-slate-200 bg-slate-50 py-20 sm:py-28">
        <div className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-navy-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
              Our Commitment
            </p>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 sm:text-xl">
              At Safe Choice Cleaning, our reputation is built on trust, consistency, and quality
              workmanship. No matter the size of the task, we are committed to delivering a
              professional service that helps keep your property clean, presentable, and cared for.
            </p>
            <div className="mt-8 flex justify-center">
              <Button to="/contact">Get in Touch</Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
