import type { Metadata } from 'next'

import ServiceLandingRoute from '@/components/pages/service-landing-route'
import { serviceLandingMetadata } from '@/lib/service-landing-content'

export const metadata: Metadata = serviceLandingMetadata('website-development-company-in-bharatpur')

export default function WebsiteDevelopmentCompanyInBharatpurPage() {
  return <ServiceLandingRoute slug="website-development-company-in-bharatpur" />
}
