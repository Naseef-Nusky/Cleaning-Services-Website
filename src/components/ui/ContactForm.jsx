import Button from './Button'

const inputDark =
  'w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder:text-slate-500 transition focus:border-orange-500/60 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-orange-500/20'

const inputLight =
  'w-full rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 placeholder:text-slate-400 transition focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-500/20'

export default function ContactForm({ variant = 'dark', className = '' }) {
  const inputClass = variant === 'dark' ? inputDark : inputLight

  return (
    <form className={`space-y-4 ${className}`} onSubmit={(e) => e.preventDefault()}>
      <input type="text" name="name" required placeholder="Your Name" className={inputClass} />
      <input type="email" name="email" required placeholder="Email Address" className={inputClass} />
      <input type="tel" name="phone" placeholder="Phone Number" className={inputClass} />
      <textarea
        name="message"
        rows={4}
        placeholder="Tell us about your carpets — room sizes, stains, pet odours..."
        className={`${inputClass} resize-none`}
      />
      <Button type="submit" className="w-full sm:w-auto">
        Send Message
      </Button>
    </form>
  )
}
