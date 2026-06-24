function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-xl font-bold text-sky-700">CleanPro Services</span>
          <nav className="hidden gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#services" className="hover:text-sky-700">Services</a>
            <a href="#about" className="hover:text-sky-700">About</a>
            <a href="#contact" className="hover:text-sky-700">Contact</a>
          </nav>
          <button
            type="button"
            className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Get a Quote
          </button>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-6 py-20 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-sky-600">
            Carpet &amp; Cleaning Services
          </p>
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
            Professional cleaning you can trust
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-600">
            React + Tailwind CSS is ready. Build your cleaning services website from here.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              type="button"
              className="rounded-lg bg-sky-600 px-6 py-3 font-semibold text-white hover:bg-sky-700"
            >
              Book a Service
            </button>
            <button
              type="button"
              className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              View Services
            </button>
          </div>
        </section>

        <section id="services" className="border-t border-slate-200 bg-white py-16">
          <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-3">
            {['Carpet Cleaning', 'Deep Home Cleaning', 'Office Cleaning'].map((service) => (
              <article
                key={service}
                className="rounded-xl border border-slate-200 p-6 shadow-sm"
              >
                <h2 className="mb-2 text-lg font-semibold">{service}</h2>
                <p className="text-sm text-slate-600">
                  Reliable, thorough cleaning tailored to your space.
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
