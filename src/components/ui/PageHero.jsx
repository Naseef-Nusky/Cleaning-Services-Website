import { Link } from 'react-router-dom'
import FadeIn from './FadeIn'

export default function PageHero({ image, eyebrow, title, description, children }) {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
      {image ? (
        <>
          <img
            src={image}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-950/60 via-surface-950/45 to-surface-950/30 sm:to-surface-950/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-950/35 via-transparent to-surface-950/10" />
        </>
      ) : (
        <>
          <div className="surface-dark surface-dark-grid absolute inset-0" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-500/5 to-transparent" />
        </>
      )}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          {eyebrow && (
            <p className="text-sm font-semibold uppercase tracking-widest text-orange-400">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 text-lg leading-relaxed text-slate-300">{description}</p>
          )}
          {children && <div className="mt-8 flex flex-wrap justify-center gap-4">{children}</div>}
        </FadeIn>
      </div>
    </section>
  )
}

export function Breadcrumb({ items }) {
  return (
    <nav className="mb-6 text-sm text-slate-400" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <span key={item.label}>
          {i > 0 && <span className="mx-2">/</span>}
          {item.to ? (
            <Link to={item.to} className="hover:text-white">
              {item.label}
            </Link>
          ) : (
            <span className="text-slate-300">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
