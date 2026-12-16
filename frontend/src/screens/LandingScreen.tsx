import HeroSection from '../components/landing/HeroSection'
import CollectionSection from '../components/landing/CollectionSection'
import OwnershipSection from '../components/landing/OwnershipSection'

export default function LandingScreen() {
  return (
    <main id="main" tabIndex={-1}>
      <HeroSection />
      <CollectionSection />
      <OwnershipSection />
    </main>
  )
}
