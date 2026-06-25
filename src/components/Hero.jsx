import { ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import { images } from '../config/images'
import { WaveDividerBottom } from './ui/WaveDivider'
import FadeIn from './ui/FadeIn'
import AnimatedText from './ui/AnimatedText'

const heroWords = ['Homes', 'Offices', 'Workspaces', 'Properties']

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] overflow-hidden pb-24 pt-28 sm:min-h-[90vh] sm:pb-32 sm:pt-36">
      <img
        src={images.hero}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full -scale-x-100 object-cover object-[85%_center] sm:scale-x-100 sm:object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-surface-950/70 via-surface-950/45 to-surface-950/20 sm:to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-950/30 via-transparent to-transparent" />

      <div className="relative mx-auto flex min-h-[calc(88vh-7rem)] max-w-7xl items-center px-4 sm:min-h-[calc(90vh-9rem)] sm:px-6 lg:px-8">
        <div className="max-w-2xl lg:max-w-3xl">
          <FadeIn>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-widest text-slate-200 backdrop-blur-sm"
            >
              <ShieldCheck className="h-4 w-4 text-orange-400" />
              Your Local Cleaning Experts
            </motion.span>

            <p className="mb-4 text-sm font-medium text-slate-300">
              Cleaning for{' '}
              <AnimatedText
                words={heroWords}
                className="min-w-[6.5rem] font-semibold text-orange-400 sm:min-w-[7.5rem]"
              />
            </p>

            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.2rem]">
              Professional Cleaning for{' '}
              <span className="bg-gradient-to-r from-orange-300 to-orange-500 bg-clip-text text-transparent">
                Homes & Workplaces
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
              Reliable home and commercial cleaning with flexible booking.
            </p>
          </FadeIn>
        </div>
      </div>

      <WaveDividerBottom fill="#ffffff" />
    </section>
  )
}
