import { Check, Copy, Landmark, Mail, Phone } from 'lucide-react'
import { MotionConfig, useSpring } from 'motion/react'
import { useEffect, useId, useState, type PointerEvent, type ReactNode } from 'react'
import { HeroArt, MotifPanel, ProgramArt } from './components/art.tsx'
import Footer from './components/Footer.tsx'
import Header from './components/Header.tsx'
import {
  CountUp,
  ImageReveal,
  Magnetic,
  Marquee,
  Reveal,
  RevealGroup,
  RevealItem,
  SplitHeadline,
  Spotlight,
} from './components/motion.tsx'
import SmoothScroll from './components/SmoothScroll.tsx'
import { ArrowLink, ButtonLink, Container, Eyebrow, Section, SectionHeading } from './components/ui.tsx'
import {
  donationMethods,
  founderStatement,
  mission,
  programs,
  site,
  stats,
  story,
  team,
  values,
  vision,
} from './data/site.ts'
import { palette as C } from './lib/palette.ts'
import { buttonClass } from './lib/utils.ts'

const invitations = [
  {
    eyebrow: 'Join us',
    title: 'Become a member',
    text: 'MOL Foundation is funded by its members through monthly contributions, donations from patrons and fundraising events.',
    href: '#contact',
    cta: 'Get in touch about membership',
    art: 'forest' as const,
  },
  {
    eyebrow: 'Give a gift',
    title: 'Sponsor a child',
    text: 'Education is a lifetime wealth that benefits a child, their family and the nation as a whole.',
    href: '#donate',
    cta: 'Ways to donate',
    art: 'clay' as const,
  },
]

const marqueeWords = [...values.map((v) => v.title), 'Educate a child', 'Build a nation']

const timeFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Freetown',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
})

const partsFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Freetown',
  weekday: 'short',
  hour: 'numeric',
  hourCycle: 'h23',
})

function SunMark() {
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0 sm:h-10 sm:w-10" aria-hidden="true">
      <circle cx="16" cy="16" r="7" fill={C.ochre} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4
        return (
          <line
            key={i}
            x1={16 + Math.cos(a) * 11}
            y1={16 + Math.sin(a) * 11}
            x2={16 + Math.cos(a) * 15}
            y2={16 + Math.sin(a) * 15}
            stroke={C.ochre}
            strokeWidth="2"
            strokeLinecap="round"
          />
        )
      })}
    </svg>
  )
}

/** Sets up Invoker Commands (`command="--copy"`) with a click fallback for browsers without CommandEvent. */
function useCopyCommands() {
  useEffect(() => {
    const timers = new WeakMap<HTMLButtonElement, number>()
    let lastMessage = ''

    function report(button: HTMLButtonElement, ok: boolean) {
      const tip = button.nextElementSibling
      if (!(tip instanceof HTMLElement)) return
      window.clearTimeout(timers.get(button))
      button.removeAttribute('data-copied')
      button.removeAttribute('data-failed')
      let message = ok ? 'Copied' : 'Copy failed'
      if (message === lastMessage) message += '\u00A0'
      lastMessage = message
      tip.textContent = ''
      void button.offsetWidth
      button.setAttribute(ok ? 'data-copied' : 'data-failed', '')
      window.requestAnimationFrame(() => {
        tip.textContent = message
      })
      timers.set(
        button,
        window.setTimeout(() => {
          button.removeAttribute('data-copied')
          button.removeAttribute('data-failed')
          tip.textContent = ''
        }, 2000),
      )
    }

    async function copy(button: HTMLButtonElement, target: HTMLElement) {
      const text = target.innerText.trim()
      if (!text) return
      try {
        await navigator.clipboard.writeText(text)
        report(button, true)
      } catch {
        report(button, false)
      }
    }

    if ('CommandEvent' in window) {
      const onCommand = (event: Event) => {
        const cmd = event as Event & { command?: string; source?: Element | null }
        if (cmd.command !== '--copy') return
        if (cmd.source instanceof HTMLButtonElement && event.target instanceof HTMLElement) {
          void copy(cmd.source, event.target)
        }
      }
      document.addEventListener('command', onCommand, true)
      return () => document.removeEventListener('command', onCommand, true)
    }

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || !(event.target instanceof Element)) return
      const button = event.target.closest<HTMLButtonElement>('button[command="--copy"]')
      if (!button) return
      const targetId = button.getAttribute('commandfor')
      const target = targetId ? document.getElementById(targetId) : null
      if (target) void copy(button, target)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
}

function DetailRow({ label, value, copyable = false }: { label: string; value: string; copyable?: boolean }) {
  const valueId = useId()

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-line py-4">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="flex items-center gap-2 text-sm text-ink">
        <span id={valueId} className="tabular-nums">
          {value}
        </span>
        {copyable && (
          <span className="relative inline-flex items-center">
            <button
              type="button"
              {...({ command: '--copy', commandfor: valueId } as Record<string, string>)}
              aria-label={`Copy ${label.toLowerCase()}: ${value}`}
              className="peer group/copy inline-flex min-h-9 min-w-9 items-center justify-center rounded-full px-2 text-muted transition-colors duration-300 hover:bg-sand hover:text-ink data-[copied]:text-forest data-[failed]:text-clay"
            >
              <Copy className="h-3.5 w-3.5 group-data-[copied]/copy:hidden" strokeWidth={1.5} aria-hidden="true" />
              <Check className="hidden h-3.5 w-3.5 group-data-[copied]/copy:block" strokeWidth={2} aria-hidden="true" />
            </button>
            <span
              role="status"
              className="pointer-events-none absolute right-0 bottom-full mb-1.5 rounded-full bg-ink px-2.5 py-1 text-[0.7rem] whitespace-nowrap text-paper opacity-0 transition-opacity duration-200 peer-data-[copied]:opacity-100 peer-data-[failed]:bg-clay peer-data-[failed]:opacity-100"
            />
          </span>
        )}
      </dd>
    </div>
  )
}

function MethodCard({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="group relative h-full overflow-hidden rounded-3xl border border-line bg-paper p-8 sm:p-10">
      <Spotlight />
      <div className="relative">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-3xl font-normal">{title}</h3>
          <span className="transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">{icon}</span>
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  )
}

/** Live local time in Freetown, with whether the office is open (Mon to Fri, 09:00 to 17:00). */
function FreetownClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(t)
  }, [])

  const parts = Object.fromEntries(partsFormat.formatToParts(now).map((p) => [p.type, p.value]))
  const hour = Number(parts.hour)
  const open = !['Sat', 'Sun'].includes(parts.weekday) && hour >= 9 && hour < 17

  return (
    <div className="rounded-3xl border border-line bg-paper p-7 sm:p-8">
      <p className="text-[0.7rem] font-medium tracking-[0.22em] text-muted uppercase">Now in Freetown</p>
      <p className="mt-3 font-serif text-5xl text-ink tabular-nums">
        <time dateTime={now.toISOString()}>{timeFormat.format(now)}</time>
      </p>
      <p className="mt-3 flex items-center gap-2 text-sm">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          {open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest opacity-60" />}
          <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? 'bg-forest' : 'bg-muted'}`} />
        </span>
        {open ? 'Our office is open' : 'Our office is currently closed.'}
      </p>
    </div>
  )
}

export default function App() {
  useCopyCommands()

  // Pointer position over the hero, -1..1 on each axis, smoothed for the parallax artwork.
  const pointerX = useSpring(0, { stiffness: 60, damping: 20 })
  const pointerY = useSpring(0, { stiffness: 60, damping: 20 })

  function onHeroMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    pointerX.set(((e.clientX - r.left) / r.width - 0.5) * 2)
    pointerY.set(((e.clientY - r.top) / r.height - 0.5) * 2)
  }

  const { bank } = donationMethods
  const iconClass = 'h-6 w-6 text-forest'
  const contactLinkClass =
    'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 hover:bg-[length:100%_1px]'

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <div id="top" className="flex min-h-screen flex-col">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-paper focus:px-4 focus:py-2"
          >
            Skip to content
          </a>

          <Header />

          <main id="main" className="flex-1">
            {/* Hero */}
            <section
              className="overflow-hidden"
              onPointerMove={onHeroMove}
              onPointerLeave={() => {
                pointerX.set(0)
                pointerY.set(0)
              }}
            >
              <Container className="grid items-end gap-12 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pt-24">
                <div className="pb-4 lg:col-span-7 lg:pb-28">
                  <Reveal y={12}>
                    <Eyebrow>London &amp; Freetown · Est. {site.founded}</Eyebrow>
                  </Reveal>
                  <h1 className="mt-8 text-[3.25rem] leading-[1] sm:text-7xl lg:text-[5.75rem]">
                    <SplitHeadline
                      delay={0.2}
                      segments={[
                        { text: 'Educate a child,' },
                        { text: 'build a nation.', italic: true, className: 'text-clay' },
                      ]}
                    />
                  </h1>
                  <Reveal delay={0.75} as="p" className="mt-8 max-w-md text-lg">
                    {site.description}
                  </Reveal>
                  <Reveal delay={0.9} className="mt-10 flex flex-col gap-3 sm:flex-row">
                    <Magnetic className="flex [&>*]:flex-1">
                      <ButtonLink href="#programmes">See our work</ButtonLink>
                    </Magnetic>
                    <Magnetic className="flex [&>*]:flex-1">
                      <ButtonLink href="#support" variant="outline">
                        Support us
                      </ButtonLink>
                    </Magnetic>
                  </Reveal>
                </div>
                <HeroArt
                  pointerX={pointerX}
                  pointerY={pointerY}
                  className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
                />
              </Container>
            </section>

            {/* Stats */}
            <section aria-label="Our impact" className="bg-indigo text-paper">
              <Container>
                <RevealGroup as="dl" className="grid grid-cols-2 lg:grid-cols-4" stagger={0.12}>
                  {stats.map((s, i) => (
                    <RevealItem
                      key={s.label}
                      className={`flex flex-col-reverse py-10 sm:py-12 ${i % 2 === 1 ? 'border-l border-paper/15 pl-6 sm:pl-10' : ''} ${
                        i > 0 ? 'lg:border-l lg:border-paper/15 lg:pl-10' : ''
                      } ${i < 2 ? 'border-b border-paper/15 lg:border-b-0' : ''}`}
                    >
                      <dt className="mt-2 text-sm text-paper/60">{s.label}</dt>
                      <dd className="font-serif text-5xl sm:text-6xl">
                        <CountUp value={s.value} />
                      </dd>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </Container>
            </section>

            {/* About: Story */}
            <Section id="about">
              <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
                <ImageReveal className="aspect-[4/5] lg:sticky lg:top-28 lg:col-span-5">
                  <img
                    src="/images/about/children-kambia.jpg"
                    alt="Schoolchildren in blue uniforms waving at the camera"
                    className="h-full w-full object-cover"
                  />
                </ImageReveal>
                <div className="lg:col-span-6 lg:col-start-7">
                  <SectionHeading eyebrow="About us" title="Why we began" />
                  <RevealGroup className="mt-8 space-y-6 text-lg" delay={0.15}>
                    {story.map((para, i) => (
                      <RevealItem as="p" key={i}>
                        {para}
                      </RevealItem>
                    ))}
                  </RevealGroup>
                </div>
              </div>
            </Section>

            {/* Mission & Vision */}
            <Section tone="sand">
              <RevealGroup className="grid gap-12 md:grid-cols-2 md:gap-0" stagger={0.2}>
                <RevealItem className="md:pr-12 lg:pr-16">
                  <Eyebrow>Mission</Eyebrow>
                  <p className="mt-6 font-serif text-3xl leading-snug text-ink sm:text-4xl">{mission}</p>
                </RevealItem>
                <RevealItem className="border-t border-ink/10 pt-12 md:border-t-0 md:border-l md:pt-0 md:pl-12 lg:pl-16">
                  <Eyebrow>Vision</Eyebrow>
                  <p className="mt-6 font-serif text-3xl leading-snug text-ink sm:text-4xl">{vision}</p>
                </RevealItem>
              </RevealGroup>
            </Section>

            {/* Founder's statement */}
            <Section tone="indigo">
              <figure className="mx-auto max-w-4xl text-center">
                <Reveal>
                  <Eyebrow light center>
                    Founder’s statement
                  </Eyebrow>
                </Reveal>
                <Reveal delay={0.1} as="p" className="mx-auto mt-8 max-w-2xl text-lg text-paper/80">
                  {founderStatement.text}
                </Reveal>
                <blockquote className="mt-10 font-serif text-3xl leading-snug text-balance text-paper sm:text-[2.5rem] sm:leading-[1.2]">
                  <Reveal delay={0.2}>“{founderStatement.quote}”</Reveal>
                </blockquote>
                <Reveal delay={0.3} as="figcaption" className="mt-10 text-sm text-paper/60">
                  <span className="text-paper">{founderStatement.name}</span>, {founderStatement.role}
                </Reveal>
              </figure>
            </Section>

            {/* Values ticker */}
            <div className="border-y border-line py-8 sm:py-10">
              <Marquee>
                {marqueeWords.map((word, i) => (
                  <span key={word} className="flex items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
                    <span
                      className={`font-serif text-5xl whitespace-nowrap sm:text-7xl ${
                        i % 2 === 1 ? 'text-muted italic' : 'text-ink'
                      }`}
                    >
                      {word}
                    </span>
                    <SunMark />
                  </span>
                ))}
              </Marquee>
            </div>

            {/* Programmes */}
            <Section id="programmes" tone="sand">
              <SectionHeading
                eyebrow="What we do"
                title="Our work in Sierra Leone"
                intro="In partnership with our sponsors, we provide scholarships and school essentials, campaign against hunger, and give under-privileged young people the hope of becoming future leaders."
              />
              <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8" stagger={0.1}>
                {programs.map((p, i) => (
                  <RevealItem key={p.slug} as="article" className="flex h-full flex-col rounded-3xl bg-paper p-8 shadow-[0_1px_0_0_var(--color-line)] sm:p-10">
                    <div className="flex items-start justify-between gap-6">
                      <ProgramArt index={i} className="h-24 w-24 shrink-0 sm:h-28 sm:w-28" />
                      <span className="font-serif text-lg text-muted">0{i + 1}</span>
                    </div>
                    <h3 className="mt-6 font-serif text-3xl leading-tight font-normal">{p.title}</h3>
                    <p className="mt-3 text-ink">{p.summary}</p>
                    <p className="mt-3 flex-1 text-sm">{p.description}</p>
                    <ul className="mt-6 border-t border-line pt-2">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-3 border-b border-line py-3 text-sm text-ink last:border-b-0">
                          <Check className="h-4 w-4 shrink-0 text-forest" strokeWidth={1.5} aria-hidden="true" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </RevealItem>
                ))}
              </RevealGroup>
            </Section>

            {/* Members */}
            <Section id="members">
              <SectionHeading
                eyebrow="Our people"
                title="Meet our members"
                intro="Our trustees and members in the UK and Sierra Leone."
              />
              <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
                {team.map((member, i) => (
                  <div key={member.name} className="group">
                    <ImageReveal className="aspect-[4/5] bg-sand" delay={(i % 4) * 0.1}>
                      <img
                        src={member.photo}
                        alt={`Portrait of ${member.name}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-[50%_42%] transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                    </ImageReveal>
                    <Reveal delay={0.2 + (i % 4) * 0.1}>
                      <h3 className="mt-6 font-serif text-2xl font-normal">{member.name}</h3>
                      <p className="mt-1 text-sm text-muted">{member.role}</p>
                      <div className="mt-4 space-y-3 text-sm">
                        {member.bio.map((para, j) => (
                          <p key={j}>{para}</p>
                        ))}
                      </div>
                    </Reveal>
                  </div>
                ))}
              </div>
            </Section>

            {/* Quote */}
            <Section tone="indigo">
              <figure className="mx-auto max-w-4xl text-center">
                <Reveal y={20}>
                  <span className="block font-serif text-8xl leading-none text-ochre" aria-hidden="true">
                    “
                  </span>
                </Reveal>
                <blockquote className="-mt-4 font-serif text-3xl leading-snug text-balance text-paper sm:text-[2.75rem] sm:leading-[1.2]">
                  <Reveal delay={0.1}>
                    Education is the most powerful weapon which you can use to change the world.
                  </Reveal>
                </blockquote>
                <Reveal delay={0.25} as="figcaption" className="mt-10 text-sm text-paper/60">
                  <span className="text-paper">Nelson Mandela</span>
                </Reveal>
              </figure>
            </Section>

            {/* Support & Donate */}
            <Section id="support">
              <RevealGroup className="grid gap-14 lg:grid-cols-2 lg:gap-16" stagger={0.15}>
                {invitations.map((item) => (
                  <RevealItem key={item.title}>
                    <a href={item.href} className="group block overflow-hidden rounded-3xl" tabIndex={-1} aria-hidden="true">
                      <MotifPanel
                        variant={item.art}
                        className="aspect-[3/2] w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                    </a>
                    <div className="mt-8">
                      <Eyebrow>{item.eyebrow}</Eyebrow>
                      <h3 className="mt-4 font-serif text-4xl font-normal">{item.title}</h3>
                      <p className="mt-4 max-w-md">{item.text}</p>
                      <div className="mt-6">
                        <ArrowLink href={item.href}>{item.cta}</ArrowLink>
                      </div>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>

              <div id="donate" tabIndex={-1} className="mt-20 scroll-mt-24 border-t border-line pt-20 outline-none sm:mt-24 sm:pt-24">
                <SectionHeading
                  eyebrow="How to give"
                  title="Ways to donate"
                  intro="We welcome all would-be patrons, donors and well-wishers. Please include your name in the payment reference so we can thank you."
                />
                <RevealGroup className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-8" stagger={0.15}>
                  <RevealItem>
                    <MethodCard title="Bank transfer" icon={<Landmark className={iconClass} strokeWidth={1.25} aria-hidden="true" />}>
                      <dl className="border-t border-line">
                        <DetailRow label="Bank" value={bank.bankName} />
                        <DetailRow label="Account name" value={bank.accountName} />
                        <DetailRow label="Account number" value={bank.accountNumber} copyable />
                        <DetailRow label="Sort code" value={bank.sortCode} copyable />
                      </dl>
                    </MethodCard>
                  </RevealItem>

                  <RevealItem>
                    <MethodCard title="In person" icon={<Phone className={iconClass} strokeWidth={1.25} aria-hidden="true" />}>
                      <p className="text-sm">Please call and a member of our team will be happy to help you.</p>
                      <div className="mt-6 space-y-8">
                        {site.contact.offices.map((office) => (
                          <div key={office.name}>
                            <p className="text-[0.7rem] font-medium tracking-[0.22em] text-muted uppercase">{office.name}</p>
                            <ul className="mt-3 border-t border-line">
                              {office.phones.map((phone) => (
                                <li key={phone} className="border-b border-line py-4 text-sm">
                                  <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="text-ink hover:text-forest">
                                    {phone}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </MethodCard>
                  </RevealItem>
                </RevealGroup>
              </div>
            </Section>

            {/* Contact */}
            <Section id="contact" tone="sand">
              <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-5">
                  <SectionHeading
                    eyebrow="Contact"
                    title="Get in touch."
                    intro="Questions about membership, sponsoring a child, partnerships or donations? We’d be glad to hear from you."
                  />
                  <Reveal delay={0.15} className="mt-8">
                    <FreetownClock />
                  </Reveal>
                </div>

                <div className="lg:col-span-6 lg:col-start-7 lg:pt-4">
                  <RevealGroup as="dl" className="border-t border-ink/10" stagger={0.08}>
                    {site.contact.offices.map((office) => (
                      <RevealItem key={office.name} className="border-b border-ink/10 py-6">
                        <dt className="text-[0.7rem] font-medium tracking-[0.22em] text-muted uppercase">
                          {office.name} <span className="normal-case tracking-normal">· {office.note}</span>
                        </dt>
                        <dd className="mt-2 text-ink">
                          <address className="not-italic">
                            {office.address.map((line) => (
                              <span key={line} className="block">
                                {line}
                              </span>
                            ))}
                          </address>
                          <span className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
                            {office.phones.map((phone) => (
                              <a
                                key={phone}
                                href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                                className={contactLinkClass}
                              >
                                {phone}
                              </a>
                            ))}
                          </span>
                        </dd>
                      </RevealItem>
                    ))}
                    <RevealItem className="border-b border-ink/10 py-6">
                      <dt className="text-[0.7rem] font-medium tracking-[0.22em] text-muted uppercase">Write</dt>
                      <dd className="mt-2 break-words text-ink">
                        <a href={`mailto:${site.contact.email}`} className={contactLinkClass}>
                          {site.contact.email}
                        </a>
                      </dd>
                    </RevealItem>
                    <RevealItem className="border-b border-ink/10 py-6">
                      <dt className="text-[0.7rem] font-medium tracking-[0.22em] text-muted uppercase">Hours</dt>
                      <dd className="mt-2 text-ink">{site.contact.hours}</dd>
                    </RevealItem>
                  </RevealGroup>

                  <Reveal delay={0.25} className="mt-8">
                    <a href={`mailto:${site.contact.email}`} className={buttonClass('primary')}>
                      <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      Email us
                    </a>
                  </Reveal>
                </div>
              </div>
            </Section>

            {/* Closing call to action */}
            <Section tone="ink">
              <div className="mx-auto max-w-3xl text-center">
                <SectionHeading center light title="Let’s build our nation together." />
                <Reveal delay={0.2} as="p" className="mx-auto mt-6 max-w-lg text-lg">
                  We welcome all would-be patrons, donors and well-wishers to join us in educating children for a better
                  tomorrow.
                </Reveal>
                <Reveal delay={0.3} className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                  <Magnetic className="flex [&>*]:flex-1">
                    <ButtonLink href="#donate" variant="light">
                      Donate
                    </ButtonLink>
                  </Magnetic>
                  <Magnetic className="flex [&>*]:flex-1">
                    <ButtonLink href={`mailto:${site.contact.email}?subject=Partnership`} variant="outline-light">
                      Become a partner
                    </ButtonLink>
                  </Magnetic>
                </Reveal>
              </div>
            </Section>
          </main>

          <Footer />
        </div>
      </SmoothScroll>
    </MotionConfig>
  )
}
