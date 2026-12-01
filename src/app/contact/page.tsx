import type { Metadata } from 'next'

import SiteShell from '@/components/layout/site-shell'
import ContactPageContent from '@/components/pages/contact-page'
import { pageMetadata } from '@/lib/site'

import '@/styles/contact.css'
import '@/styles/site-v2.css'

export const metadata: Metadata = pageMetadata({
  title: 'Contact — Shribi Technologies',
  description:
    'Contact Shribi Technologies — offices in Noida, Mathura, and Jaipur. Email, phone, and business hours. We respond within one business day.',
  path: '/contact/',
})

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string; message?: string }>
}) {
  const params = await searchParams

  return (
    <SiteShell activePage="contact" bodyClass="page-contact">
      <ContactPageContent defaultSubject={params.subject} defaultMessage={params.message} />
    </SiteShell>
  )
}
