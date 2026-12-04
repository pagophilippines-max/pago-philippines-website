import { About } from '@/components/proposal/about'
import { Accountability } from '@/components/proposal/accountability'
import { Activities } from '@/components/proposal/activities'
import { ContactFooter } from '@/components/proposal/contact-footer'
import { Hero } from '@/components/proposal/hero'
import { Invitation } from '@/components/proposal/invitation'
import { Leadership } from '@/components/proposal/leadership'
import { MedicalOutreach } from '@/components/proposal/medical-outreach'
import { PagoInAction } from '@/components/proposal/pago-in-action'
import { ProjectBackground } from '@/components/proposal/project-background'
import { ReliefKit } from '@/components/proposal/relief-kit'
import { SiteHeader } from '@/components/proposal/site-header'
import { Sponsorship } from '@/components/proposal/sponsorship'
import { SupportingDocuments } from '@/components/proposal/supporting-documents'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Leadership />
        <ProjectBackground />
        <Activities />
        <PagoInAction />
        <ReliefKit />
        <Sponsorship />
        <MedicalOutreach />
        <Accountability />
        <SupportingDocuments />
        <Invitation />
      </main>
      <ContactFooter />
    </>
  )
}
