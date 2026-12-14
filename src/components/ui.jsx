import { useRef } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { gsap, SplitText, useGSAP, reduced } from '../lib/gsap'

export const cn = (...a) => twMerge(clsx(a))
export const fa = (n) => Number(n).toLocaleString('fa-IR')
export const pad = (n) => String(n).padStart(2, '0').replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])

/*
 * Heading whose lines slide up from behind a mask when scrolled into view.
 * Persian letters join, so we split by lines only — never by characters.
 */
export function SplitReveal({ as: Tag = 'h2', className, children, delay = 0, start = 'top 85%' }) {
  const ref = useRef(null)
  useGSAP(() => {
    if (reduced) return
    SplitText.create(ref.current, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 115,
          duration: 1.3,
          stagger: 0.1,
          delay,
          scrollTrigger: { trigger: ref.current, start, once: true },
        }),
    })
  }, { scope: ref })
  return <Tag ref={ref} className={className}>{children}</Tag>
}

/* Button label that rolls up to a copy of itself on hover */
function Roll({ children }) {
  return (
    <span className="relative block overflow-hidden">
      <span className="flex items-center justify-center gap-2 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-full">{children}</span>
      <span aria-hidden="true" className="absolute inset-0 flex translate-y-full items-center justify-center gap-2 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0">{children}</span>
    </span>
  )
}

export function PrimaryButton({ children, className, ...props }) {
  return (
    <button
      {...props}
      className={cn(
        'group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full bg-gradient-to-l from-amber to-ember px-7 py-3.5 text-[15px] font-semibold text-ink',
        'shadow-[0_8px_30px_-10px_rgba(207,74,31,.7)] transition duration-500 hover:shadow-[0_14px_44px_-8px_rgba(232,150,58,.85)] active:scale-[.98]',
        className,
      )}
    >
      <span className="absolute inset-0 translate-y-full rounded-full bg-gradient-to-l from-[#f3ad5e] to-amber transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
      <span className="relative"><Roll>{children}</Roll></span>
    </button>
  )
}

export function SecondaryButton({ children, className, ...props }) {
  return (
    <button
      {...props}
      className={cn(
        'group inline-flex cursor-pointer items-center justify-center rounded-full border border-bone/15 px-7 py-3.5 text-[15px] font-medium text-bone/85',
        'transition duration-500 hover:border-amber/50 hover:text-bone active:scale-[.98]',
        className,
      )}
    >
      <Roll>{children}</Roll>
    </button>
  )
}

/* Section heading: index + label, then a masked line reveal for the title */
export function SectionHead({ index, label, title, sub, align = 'start' }) {
  return (
    <div className={cn('mb-14 md:mb-20', align === 'center' && 'mx-auto max-w-2xl text-center')}>
      <div data-reveal className={cn('mb-5 flex items-center gap-3 text-sm text-bone/45', align === 'center' && 'justify-center')}>
        <span className="text-amber tabular-nums">{index}</span>
        <span className="h-px w-8 bg-bone/20" />
        <span>{label}</span>
      </div>
      <SplitReveal className="text-3xl font-bold leading-[1.4] tracking-tight md:text-5xl">{title}</SplitReveal>
      {sub && <p data-reveal className="mt-5 max-w-xl text-base leading-8 text-bone/55 md:text-lg">{sub}</p>}
    </div>
  )
}

/* Brand marks — only used next to the actual contact channels */
export const TelegramIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M21.94 4.3 18.7 19.6c-.24 1.07-.88 1.34-1.78.83l-4.93-3.63-2.38 2.29c-.26.26-.48.48-.99.48l.35-5.02 9.13-8.25c.4-.35-.09-.55-.61-.2L6.2 13.2 1.34 11.7c-1.06-.33-1.08-1.06.22-1.57L20.6 2.78c.88-.33 1.65.2 1.34 1.52Z"/></svg>
)
export const WhatsappIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.04 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.56.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.01c0-5.2 4.23-9.44 9.43-9.44 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43Zm8.03-17.46A11.3 11.3 0 0 0 12.04.72C5.78.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.6l6.01-1.58a11.3 11.3 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.08 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02Z"/></svg>
)
