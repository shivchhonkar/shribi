import type { Metadata } from 'next'

import ServiceLandingRoute from '@/components/pages/service-landing-route'
import { serviceLandingMetadata } from '@/lib/service-landing-content'

export const metadata: Metadata = serviceLandingMetadata('website-development-company-in-palwal')

export default function WebsiteDevelopmentCompanyInPalwalPage() {
  return <ServiceLandingRoute slug="website-development-company-in-palwal" />
}
