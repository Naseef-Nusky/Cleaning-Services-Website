import PageTitle from '../components/ui/PageTitle'
import PageHero from '../components/ui/PageHero'
import FAQSection from '../components/FAQ'
import { images } from '../config/images'

export default function FAQPage() {
  return (
    <>
      <PageTitle
        title="FAQ | Safe Choice Cleaning"
        description="Frequently asked questions about carpet cleaning, drying times, stain removal, equipment and service areas."
      />
      <PageHero
        image={images.banners.faq}
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Everything you need to know before booking your carpet clean."
      />
      <FAQSection />
    </>
  )
}
