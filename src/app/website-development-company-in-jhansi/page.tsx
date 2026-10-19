import type { Metadata } from 'next'

import ServiceLandingRoute from '@/components/pages/service-landing-route'
import { serviceLandingMetadata } from '@/lib/service-landing-content'

export const metadata: Metadata = serviceLandingMetadata('website-development-company-in-jhansi')

export default function WebsiteDevelopmentCompanyInJhansiPage() {
  return <ServiceLandingRoute slug="website-development-company-in-jhansi" />
}
