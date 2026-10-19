import type { Metadata } from 'next'

import ServiceLandingRoute from '@/components/pages/service-landing-route'
import { serviceLandingMetadata } from '@/lib/service-landing-content'

export const metadata: Metadata = serviceLandingMetadata('website-development-company-in-meerut')

export default function WebsiteDevelopmentCompanyInMeerutPage() {
  return <ServiceLandingRoute slug="website-development-company-in-meerut" />
}
