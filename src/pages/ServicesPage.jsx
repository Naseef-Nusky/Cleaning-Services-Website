import PageTitle from '../components/ui/PageTitle'
import PageHero from '../components/ui/PageHero'
import Services from '../components/Services'
import Button from '../components/ui/Button'
import { images } from '../config/images'

export default function ServicesPage() {
  return (
    <>
      <PageTitle
        title="Carpet Cleaning Services | Safe Choice Cleaning"
        description="Commercial, residential, deep carpet and end of tenancy cleaning by a trusted local team."
      />
      <PageHero
        image={images.banners.services}
        eyebrow="Services"
        title="Professional Carpet Cleaning for Every Need"
        description="From home carpet refreshes to commercial contracts, deep steam cleans and end-of-tenancy care — explore our services."
      >
        <Button to="/contact">Request a Quote</Button>
      </PageHero>
      <Services columns={2} imageAfterTitle />
    </>
  )
}
