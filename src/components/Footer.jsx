import { Link } from 'react-router-dom'
import { MessageCircle, Mail, MapPin, Phone } from 'lucide-react'
import { images } from '../config/images'
import { serviceNavLinks } from '../data/navigation'
import FadeIn from './ui/FadeIn'

function SocialIcon({ type }) {
  if (type === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    )
  }
  if (type === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    )
  }
  return <MessageCircle className="h-4 w-4" />
}

const socials = [
  { type: 'facebook', label: 'Facebook', href: '#' },
  { type: 'instagram', label: 'Instagram', href: '#' },
  { type: 'whatsapp', label: 'WhatsApp', href: '#' },
]

export default function Footer() {
  const launchYear = 2026
  const currentYear = new Date().getFullYear()
  const copyrightYear =
    currentYear > launchYear ? `${launchYear}–${currentYear}` : String(currentYear)

  return (
    <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            <FadeIn>
              <Link to="/" className="inline-flex transition hover:opacity-90">
                <img
                  src={images.logoDark}
                  alt="Safe Choice Cleaning"
                  className="h-12 w-auto sm:h-14"
                />
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">
                Professional carpet and upholstery cleaning. Licensed, insured and locally trusted.
              </p>
              <div className="mt-6 flex gap-2">
                {socials.map(({ type, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition hover:border-navy-300 hover:bg-navy-50 hover:text-navy-800"
                  >
                    <SocialIcon type={type} />
                  </a>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.06}>
              <h3 className="text-xs font-bold uppercase tracking-widest text-navy-800">Pages</h3>
              <ul className="mt-5 space-y-3">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'About', to: '/about' },
                  { label: 'Services', to: '/services' },
                  { label: 'FAQ', to: '/faq' },
                  { label: 'Contact', to: '/contact' },
                ].map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-sm text-slate-600 transition hover:text-navy-800">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={0.08}>
              <h3 className="text-xs font-bold uppercase tracking-widest text-navy-800">Services</h3>
              <ul className="mt-5 space-y-3">
                {serviceNavLinks.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-sm text-slate-600 transition hover:text-navy-800">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={0.12}>
              <h3 className="text-xs font-bold uppercase tracking-widest text-navy-800">Contact</h3>
              <ul className="mt-5 space-y-4">
                <li className="flex items-start gap-3 text-sm text-slate-600">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                  <span>24 Business Park Drive, Suite 100<br />Your City, UK</span>
                </li>
                <li>
                  <a href="mailto:info@safechoicecleaning.com" className="flex items-center gap-3 text-sm text-slate-600 hover:text-navy-800">
                    <Mail className="h-5 w-5 shrink-0 text-orange-600" />
                    info@safechoicecleaning.com
                  </a>
                </li>
                <li>
                  <a href="tel:+447386082151" className="flex items-center gap-3 text-sm text-slate-600 hover:text-navy-800">
                    <Phone className="h-5 w-5 shrink-0 text-orange-600" />
                    07386 082151
                  </a>
                </li>
              </ul>
            </FadeIn>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row">
            <p className="text-sm text-slate-500">© {copyrightYear} Safe Choice Cleaning. All rights reserved.</p>
            <p className="text-xs text-slate-500">Professional carpet cleaning · Residential & commercial</p>
          </div>
        </div>
      </footer>
  )
}
