import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { buttonClass, type ButtonVariant } from '../lib/utils.ts'
import { RevealGroup, RevealItem } from './motion.tsx'

/*
 * Spacing rhythm used across the site:
 *   Section padding        py-20 / sm:py-24 / lg:py-28
 *   Heading -> content     mt-12 / lg:mt-16
 *   Grid gaps              gap-10 (cards), gap-12 / lg:gap-16 (columns)
 *   Inside text blocks     eyebrow -> title mt-5, title -> paragraph mt-5/6
 */

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10 ${className}`}>{children}</div>
}

type Tone = 'paper' | 'sand' | 'ink' | 'indigo'

const tones: Record<Tone, string> = {
  paper: 'bg-paper',
  sand: 'bg-sand',
  ink: 'bg-ink text-paper/70',
  indigo: 'bg-indigo text-paper/75',
}

export function Section({
  children,
  tone = 'paper',
  className = '',
  id,
}: {
  children: ReactNode
  tone?: Tone
  className?: string
  id?: string
}) {
  return (
    <section
      id={id}
      tabIndex={id ? -1 : undefined}
      className={`scroll-mt-20 py-20 outline-none sm:py-24 lg:py-28 ${tones[tone]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  )
}

export function Eyebrow({ children, light = false, center = false }: { children: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-[0.7rem] font-medium tracking-[0.22em] uppercase ${
        light ? 'text-paper/60' : 'text-muted'
      } ${center ? 'justify-center' : ''}`}
    >
      <span className={`h-0.5 w-8 rounded-full ${light ? 'bg-ochre' : 'bg-clay'}`} aria-hidden="true" />
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  light = false,
}: {
  eyebrow?: string
  title: string
  intro?: string
  center?: boolean
  light?: boolean
}) {
  return (
    <RevealGroup className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`} stagger={0.08}>
      {eyebrow && (
        <RevealItem>
          <Eyebrow light={light} center={center}>
            {eyebrow}
          </Eyebrow>
        </RevealItem>
      )}
      <RevealItem>
        <h2 className={`mt-5 text-4xl leading-[1.08] sm:text-5xl ${light ? 'text-paper' : ''}`}>{title}</h2>
      </RevealItem>
      {intro && (
        <RevealItem>
          <p className={`mt-6 text-lg ${light ? 'text-paper/70' : 'text-ink-soft'}`}>{intro}</p>
        </RevealItem>
      )}
    </RevealGroup>
  )
}

export function ButtonLink({
  href,
  variant = 'primary',
  children,
  className = '',
}: {
  href: string
  variant?: ButtonVariant
  children: ReactNode
  className?: string
}) {
  return (
    <a href={href} className={`${buttonClass(variant)} ${className}`}>
      {children}
    </a>
  )
}

/** Understated text link with an arrow that nudges on hover. */
export function ArrowLink({
  href,
  children,
  light = false,
  label,
}: {
  href: string
  children: ReactNode
  light?: boolean
  label?: string
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className={`group relative after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] inline-flex items-center gap-2 border-b pb-1 text-sm font-medium transition-colors duration-300 ${
        light ? 'border-paper/30 text-paper hover:border-paper' : 'border-ink/20 text-ink hover:border-ink'
      }`}
    >
      {children}
      <ArrowRight
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </a>
  )
}
