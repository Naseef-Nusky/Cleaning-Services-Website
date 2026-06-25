import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import { images } from '../config/images'
import { navLinks, serviceNavLinks } from '../data/navigation'
import Button from './ui/Button'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive ? 'text-navy-800' : 'text-slate-600 hover:text-navy-800'
    }`

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center transition hover:opacity-90" onClick={() => setOpen(false)}>
          <img
            src={images.logoDark}
            alt="Safe Choice Cleaning"
            className="h-12 w-auto sm:h-14"
          />
        </Link>

        <ul className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) =>
            link.label === 'Services' ? (
              <li key={link.to} className="relative group">
                <button
                  type="button"
                  className="flex items-center gap-1 text-sm font-medium text-slate-600 transition hover:text-navy-800"
                >
                  Services
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100">
                  <ul className="min-w-[220px] rounded-xl border border-slate-200 bg-white py-2 shadow-xl">
                    <li>
                      <Link to="/services" className="block px-4 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50">
                        All Services
                      </Link>
                    </li>
                    {serviceNavLinks.map((s) => (
                      <li key={s.to}>
                        <Link to={s.to} className="block px-4 py-2 text-sm text-slate-600 hover:bg-navy-50 hover:text-navy-800">
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ) : (
              <li key={link.to}>
                <NavLink to={link.to} className={linkClass} end={link.to === '/'}>
                  {link.label}
                </NavLink>
              </li>
            ),
          )}
        </ul>

        <div className="hidden lg:block">
          <Button to="/contact">Book Now</Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-navy-800 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <ul className="px-4 py-4">
            {navLinks.map((link) => (
              <li key={link.to}>
                {link.label === 'Services' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setServicesOpen(!servicesOpen)}
                      className="flex w-full items-center justify-between py-3 text-slate-700"
                    >
                      Services
                      <ChevronDown className={`h-4 w-4 transition ${servicesOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {servicesOpen && (
                      <ul className="mb-2 ml-3 border-l border-slate-200 pl-3">
                        <li>
                          <Link to="/services" className="block py-2 text-sm text-navy-800" onClick={() => setOpen(false)}>
                            All Services
                          </Link>
                        </li>
                        {serviceNavLinks.map((s) => (
                          <li key={s.to}>
                            <Link to={s.to} className="block py-2 text-sm text-slate-600" onClick={() => setOpen(false)}>
                              {s.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className="block py-3 text-slate-700"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                )}
              </li>
            ))}
            <li className="pt-3">
              <Button to="/contact" className="w-full" onClick={() => setOpen(false)}>
                Book Now
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
