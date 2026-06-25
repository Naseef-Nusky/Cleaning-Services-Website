import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import PageTitle from '../components/ui/PageTitle'
import PageHero from '../components/ui/PageHero'
import ContactForm from '../components/ui/ContactForm'
import FadeIn from '../components/ui/FadeIn'
import { images } from '../config/images'

const contactDetails = [
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['24 Business Park Drive, Suite 100', 'Your City, UK'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['07386 082151'],
    href: 'tel:+447386082151',
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['info@safechoicecleaning.com'],
    href: 'mailto:info@safechoicecleaning.com',
  },
  {
    icon: Clock,
    title: 'Opening Hours',
    lines: ['Mon – Fri: 8:00am – 6:00pm', 'Sat: 9:00am – 4:00pm'],
  },
]

export default function ContactPage() {
  return (
    <>
      <PageTitle
        title="Contact Us | Safe Choice Cleaning"
        description="Get in touch for a free carpet cleaning quote. Call, email or send us a message — we reply within 24 hours."
      />
      <PageHero
        image={images.banners.contact}
        eyebrow="Contact Us"
        title="We'd Love to Hear From You"
        description="Request a free quote, ask about stain removal or tell us about your carpets. Our local team responds within 24 hours."
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
            <FadeIn className="lg:col-span-7">
              <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
                Send a message
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
                Request a free quote
              </h2>
              <p className="mt-4 max-w-xl text-lg text-slate-600">
                Fill in the form and we will get back to you within 24 hours with a clear,
                no-obligation quote.
              </p>
              <ContactForm variant="light" className="mt-10 max-w-xl" />
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
                  Other ways to reach us
                </p>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-navy-900">
                  Contact information
                </h2>

                <ul className="mt-10 space-y-10">
                  {contactDetails.map((item) => {
                    const Icon = item.icon
                    const body = (
                      <div className="flex gap-5">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                          <Icon className="h-6 w-6" strokeWidth={1.75} />
                        </span>
                        <div className="pt-1">
                          <h3 className="font-display text-lg font-bold text-navy-900">
                            {item.title}
                          </h3>
                          <div className="mt-2 space-y-1 leading-relaxed text-slate-600">
                            {item.lines.map((line) => (
                              <p key={line}>{line}</p>
                            ))}
                          </div>
                        </div>
                      </div>
                    )

                    return (
                      <li key={item.title}>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="group block transition hover:opacity-90"
                          >
                            {body}
                          </a>
                        ) : (
                          body
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  )
}
