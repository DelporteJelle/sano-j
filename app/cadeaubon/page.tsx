import type { Metadata } from 'next'
import Button from '@/components/ui/Button'
import SectionHeader from '@/components/ui/SectionHeader'
import { CONTACT_INFO } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Cadeaubon',
  description: 'Geef een massage cadeau! Bestel een cadeaubon voor een vrij bedrag of een specifieke behandeling bij Sano-J Massage & Welzijn in Merelbeke.',
}

export default function CadeaubonPage() {
  return (
    <section className="min-h-screen bg-cream flex items-center justify-center px-8 md:px-12 py-32">
      <div className="max-w-xl text-center">
        <span className="text-5xl mb-6 block">🎁</span>
        <SectionHeader
          tag="Het perfecte cadeau"
          title="Cadeaubon"
          subtitle="Het mooiste cadeau dat je kunt geven? Tijd en rust. Trakteer iemand op een heerlijke massage om weer helemaal op te laden."
          className="mb-8"
        />
        <p className="text-[15px] text-brand-gray leading-relaxed mb-10">
          Kies een vrij te bepalen bedrag of een specifieke behandeling. Neem contact op
          met Jonas om de details te bespreken en de bon te bestellen. Betalen kan ter
          plaatse, cash of via Payconiq.
        </p>
        <p className="text-[15px] text-brand-gray leading-relaxed mb-4">
          Vraag je cadeaubon aan door te mailen naar{' '}
          <a className="underline" href={`mailto:${CONTACT_INFO.email}`}>
            {CONTACT_INFO.email}
          </a>
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" href={`mailto:${CONTACT_INFO.email}?subject=Cadeaubon%20bestellen`}>
            Bestel via e-mail
          </Button>
          <Button variant="secondary" href={CONTACT_INFO.phoneHref}>
            Bel {CONTACT_INFO.phone}
          </Button>
        </div>
      </div>
    </section>
  )
}
