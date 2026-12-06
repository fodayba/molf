import { useEffect, type ReactNode } from 'react'
import Footer from '../components/Footer.tsx'
import Logo from '../components/Logo.tsx'
import { Container } from '../components/ui.tsx'
import { site } from '../data/site.ts'

/** Shown on both pages. Update whenever either page changes. */
const lastUpdated = '6 December 2026'

const linkClass = 'text-ink underline decoration-line underline-offset-4 hover:decoration-ink'
const email = (
  <a href={`mailto:${site.contact.email}`} className={linkClass}>
    {site.contact.email}
  </a>
)
const hq = site.contact.offices[0]

function H2({ children }: { children: ReactNode }) {
  return <h2 className="mt-14 font-serif text-3xl font-normal">{children}</h2>
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-4 list-disc space-y-2 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}

function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => {
    document.title = `${title} | ${site.name}`
  }, [title])

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-line">
        <Container className="flex items-center justify-between py-5">
          <a href="/" aria-label={`${site.name}, home`}>
            <Logo />
          </a>
          <a href="/" className="text-sm text-ink hover:text-forest">
            Back to the site
          </a>
        </Container>
      </header>
      <main id="main" className="flex-1">
        <Container className="py-16 sm:py-24">
          <article className="mx-auto max-w-2xl">
            <h1 className="text-5xl sm:text-6xl">{title}</h1>
            <p className="mt-4 text-sm text-muted">Last updated: {lastUpdated}</p>
            <div className="mt-10 space-y-4">{children}</div>
          </article>
        </Container>
      </main>
      <Footer onHome={false} />
    </div>
  )
}

export function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy policy">
      <p>
        This policy explains what personal information {site.name} (“MOL Foundation”, “we”) collects, why we collect it,
        and your rights over it under UK data protection law (the UK GDPR and the Data Protection Act 2018).
      </p>

      <H2>Who we are</H2>
      <p>
        {site.name} is a registered charity in England and Wales (No. {site.charityNumber}) and in Sierra Leone. We are the
        controller of the personal information described here. Our address is {hq.address.join(', ')}.
        {site.icoNumber && ` We are registered with the Information Commissioner’s Office (registration number ${site.icoNumber}).`}
      </p>
      <p>For any question about this policy or your information, email {email}.</p>

      <H2>What we collect</H2>
      <List
        items={[
          <>
            <strong>When you contact us</strong> by email or phone: your name, contact details and what you tell us.
          </>,
          <>
            <strong>When you donate</strong>: your name, contact details, the amount and date of your donation, and the
            payment reference shown on our bank statement. We do not see or store your card or full bank details.
          </>,
          <>
            <strong>When you become a member</strong>: your name, contact details, membership records and the details of
            your monthly contributions.
          </>,
        ]}
      />

      <H2>How we use it, and our lawful basis</H2>
      <List
        items={[
          <>To reply to your enquiry (our legitimate interest in responding to people who contact us).</>,
          <>To record and acknowledge donations, and keep a list of our donors (legitimate interests).</>,
          <>To run your membership and collect contributions (to carry out our agreement with you).</>,
          <>To keep financial records that charity and tax law require us to keep (legal obligation).</>,
          <>
            To send you news and appeals by email, only if you have agreed to this (consent). You can opt out at any time
            by emailing us.
          </>,
        ]}
      />
      <p>We never sell or rent your information.</p>

      <H2>Who we share it with</H2>
      <p>
        We share information only where needed: with service providers who help us run the charity, such as our bank and
        email provider, and with regulators or authorities where the law requires it. Where we share information with our
        branch in Freetown, Sierra Leone, we share only what is needed for our work and take steps to keep it safe.
      </p>

      <H2>How long we keep it</H2>
      <List
        items={[
          <>Enquiries: up to two years after our last contact with you.</>,
          <>Donation and membership records: for as long as you support us, then six years for accounting purposes.</>,
          <>If you ask us to stop contacting you, we keep a short note so we respect that request.</>,
        ]}
      />

      <H2>Your rights</H2>
      <p>You have the right to:</p>
      <List
        items={[
          'ask for a copy of the information we hold about you',
          'ask us to correct or delete it',
          'object to, or ask us to limit, how we use it',
          'ask us to transfer it to you or another organisation',
          'withdraw your consent at any time, where we rely on consent',
        ]}
      />
      <p>To use any of these rights, email {email}. We will reply within one month.</p>
      <p>
        If you are unhappy with how we have handled your information, you can complain to the Information Commissioner’s
        Office at{' '}
        <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer" className={linkClass}>
          ico.org.uk
        </a>{' '}
        or on 0303 123 1113. We would appreciate the chance to put things right first.
      </p>

      <H2>Cookies</H2>
      <p>
        This website does not use cookies, analytics or any other tracking. Our fonts and images are served from our own
        website, so visiting it does not send your information to third parties such as Google Fonts.
      </p>
      <p>
        Our hosting provider, Google Firebase, processes your IP address and basic browser details to deliver the website
        and keep it secure. Links to Facebook, Instagram and X take you to sites with their own privacy and cookie
        policies.
      </p>

      <H2>Changes to this policy</H2>
      <p>If we change this policy, we will update it on this page and change the date at the top.</p>
    </LegalLayout>
  )
}

export function TermsOfUse() {
  return (
    <LegalLayout title="Terms of use">
      <p>
        These terms apply to your use of this website, run by {site.name}, a registered charity in England and Wales (No.{' '}
        {site.charityNumber}). By using the website you accept them.
      </p>

      <H2>About the content</H2>
      <p>
        We provide this website to tell you about our work. We try to keep it accurate and up to date, but we cannot
        guarantee that everything on it is complete or current.
      </p>

      <H2>Our logo, words and photos</H2>
      <p>
        The MOL Foundation name, logo, text and photos on this website belong to us or are used with permission. Please do
        not copy or reuse them without asking us first, except to share or link to our work.
      </p>

      <H2>Donations</H2>
      <p>
        Donations made by bank transfer go directly to our charity bank account and are used for our charitable work. If
        you have made a donation in error, email {email} as soon as possible and we will do our best to help.
      </p>

      <H2>Links to other websites</H2>
      <p>We are not responsible for the content or privacy practices of websites we link to, such as our social media pages.</p>

      <H2>Liability</H2>
      <p>
        As far as the law allows, we are not liable for any loss arising from your use of this website. Nothing in these
        terms limits liability that cannot be limited by law.
      </p>

      <H2>Your privacy</H2>
      <p>
        Our{' '}
        <a href="/privacy" className={linkClass}>
          privacy policy
        </a>{' '}
        explains how we handle your personal information.
      </p>

      <H2>Law</H2>
      <p>These terms are governed by the law of England and Wales.</p>

      <p className="pt-6">Questions about these terms? Email {email}.</p>
    </LegalLayout>
  )
}
