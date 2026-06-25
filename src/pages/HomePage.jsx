import PageTitle from '../components/ui/PageTitle'
import Hero from '../components/Hero'
import Services from '../components/Services'
import About from '../components/About'
import CareSection from '../components/CareSection'
import Testimonials from '../components/Testimonials'
import Projects from '../components/Projects'
import FAQSection from '../components/FAQ'

export default function HomePage() {
  return (
    <>
      <PageTitle
        title="Safe Choice Cleaning | Professional Cleaning for Homes & Workplaces"
        description="Safe Choice Cleaning — reliable home and commercial cleaning across the local area."
      />
      <Hero />
      <About brief />
      <Services limit={4} columns={2} />
      <CareSection />
      <Testimonials />
      <Projects preview />
      <FAQSection limit={3} showViewAll />
    </>
  )
}
