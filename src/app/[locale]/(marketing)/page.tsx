import { DiscoveryExperience } from "@/components/landing/discovery-experience"
import { LocationsSection } from "@/components/landing/locations-section"
import { PlatformRoles } from "@/components/landing/platform-roles"
import { PricingSection } from "@/components/landing/pricing-section"
import { TrustAndPwa } from "@/components/landing/trust-and-pwa"
import { FinalCta } from "@/components/landing/final-cta"

export default function HomePage() {
  return (
    <>
      <DiscoveryExperience />
      <LocationsSection />
      <PlatformRoles />
      <PricingSection />
      <TrustAndPwa />
      <FinalCta />
    </>
  )
}
