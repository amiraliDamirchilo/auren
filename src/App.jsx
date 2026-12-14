import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowLeft, X, Copy, Check } from 'lucide-react'
import { gsap, ScrollTrigger, SplitText, useGSAP, reduced } from './lib/gsap'
import { PrimaryButton, SecondaryButton, SectionHead, SplitReveal, TelegramIcon, WhatsappIcon, cn, fa, pad } from './components/ui'
import { CONTACT } from './config'

/* ------------------------------ content ------------------------------ */
const PLANS = [
  {
    name: 'Start Editor',
    fa: 'استارت ادیتور',
    price: 6500000,
    for: 'برای ادیتوری که می‌خواد سریع و حرفه‌ای آنلاین بشه.',
    features: [
      'سایت پورتفولیو ۶ صفحه‌ای',
      'داشبورد برای اضافه کردن نمونه‌کار',
      '۷ روز پشتیبانی رایگان',
      '۳ بار ویرایش رایگان',
    ],
  },
  {
    name: 'Professional Editor',
    fa: 'پروفشنال ادیتور',
    price: 10000000,
    for: 'برای ادیتوری که می‌خواد همه‌چیز رو خودش کنترل کنه.',
    featured: true,
    features: [
      'تا ۸ صفحه',
      'داشبورد کامل: نمونه‌کار، فیدبک و تغییر همه‌ی محتوا',
      'سئوی پایه',
      '۱ ماه پشتیبانی رایگان',
      '۸ بار ویرایش رایگان',
    ],
  },
  {
    name: 'Studio Creator Pro',
    fa: 'استودیو کریتور پرو',
    price: 95000000,
    for: 'برای استودیوها و تیم‌هایی که یک سیستم کامل لازم دارن.',
    features: [
      'صفحات نامحدود',
      'طراحی کاملاً اختصاصی',
      'داشبورد کامل: نمونه‌کار، فیدبک و تغییر همه‌ی محتوا',
      'داشبورد مدیریت مشتری‌ها و ساخت فاکتور',
      '۳ ماه هاست رایگان',
      'دامنه‌ی ‎.com‎ یک‌ساله',
      'سئوی سطح متوسط',
    ],
  },
]

const OFFER = [
  { t: 'پورتفولیو', d: 'نمونه‌کارهات با کیفیت کامل و سرعت بالا پخش می‌شن؛ مرتب، دسته‌بندی‌شده و قابل اشتراک.' },
  { t: 'داشبورد', d: 'بدون کدنویسی ویدیو و پروژه‌ی جدید اضافه می‌کنی، فیدبک می‌گیری و محتوا رو عوض می‌کنی.' },
  { t: 'سئو', d: 'کارفرما وقتی اسم تو یا «ادیتور ویدیو» رو سرچ می‌کنه، به سایت خودت می‌رسه.' },
  { t: 'پشتیبانی و ویرایش', d: 'بعد از تحویل تنهات نمی‌ذارم؛ هر پلن دوره‌ی پشتیبانی و ویرایش رایگان خودش رو داره.' },
]

const STEPS = [
  { t: 'گفتگو', d: 'سبک کار، مخاطب و هدفت رو می‌شنوم و پلن مناسب رو انتخاب می‌کنیم.' },
  { t: 'طراحی', d: 'ظاهر سایت رو بر اساس هویت بصری خودت طراحی می‌کنم.' },
  { t: 'ساخت', d: 'سایت و داشبورد ساخته می‌شه و نمونه‌کارها بارگذاری می‌شن.' },
  { t: 'تحویل', d: 'سایت آنلاین می‌شه و دوره‌ی پشتیبانی و ویرایش شروع می‌شه.' },
]

const FAQ = [
  { q: 'پرداخت چطوریه؟', a: 'قیمت‌ها به تومانه. بعد از هماهنگی تو تلگرام یا واتساپ، روش پرداخت و مراحل رو با هم مشخص می‌کنیم.' },
  { q: 'چقدر طول می‌کشه سایتم آماده بشه؟', a: 'بسته به پلن، معمولاً بین یک تا چهار هفته. برای پلن استودیو زمان‌بندی دقیق رو اول کار مشخص می‌کنیم.' },
  { q: 'خودم می‌تونم نمونه‌کار اضافه کنم؟', a: 'بله. همه‌ی پلن‌ها داشبورد دارن و بدون دانش فنی می‌تونی ویدیو و پروژه اضافه کنی.' },
  { q: 'منظور از «ویرایش رایگان» چیه؟', a: 'بعد از تحویل، تعداد مشخصی تغییر در طراحی یا محتوا رو بدون هزینه انجام می‌دم.' },
]

const NAV = [['offer', 'امکانات'], ['dashboard', 'داشبورد'], ['process', 'روند کار'], ['pricing', 'قیمت‌ها'], ['faq', 'سوالات']]

/* ------------------------------ brand ------------------------------ */
const MARK_A = 'M357 693 590 352h75l232 341H775L628 450 495 693Z'
const MARK_SWOOSH = 'M360 692Q625 470 1010 408Q650 498 372 694Z'

function MarkGradient({ id }) {
  return (
    <defs>
      <linearGradient id={id} x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F29A3A" />
        <stop offset=".5" stopColor="#E0541C" />
        <stop offset="1" stopColor="#7A1E14" />
      </linearGradient>
    </defs>
  )
}

function AurenMark({ className, gap = '#0b0908', id = 'auren-g' }) {
  return (
    <svg viewBox="340 340 690 360" className={className} aria-hidden="true">
      <MarkGradient id={id} />
      <path d={MARK_A} fill={`url(#${id})`} />
      <path d="M340 700Q600 455 1015 398" fill="none" stroke={gap} strokeWidth="22" />
      <path d={MARK_SWOOSH} fill={`url(#${id})`} />
    </svg>
  )
}

function Brand({ className }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)} dir="ltr">
      <AurenMark className="h-6 w-auto" id="auren-brand" />
      <span className="text-[19px] font-semibold tracking-[0.04em]">Auren</span>
    </span>
  )
}

/* ------------------------------ intro ------------------------------ */
// The logo draws itself once per visit, then the curtain lifts to reveal the hero.
function Intro({ onDone }) {
  const ref = useRef(null)
  useGSAP(() => {
    const q = gsap.utils.selector(ref)
    gsap.timeline({ onComplete: onDone })
      .from(q('.stroke'), { drawSVG: 0, duration: 1.1, ease: 'power2.inOut', stagger: 0.15 })
      .to(q('.fill'), { opacity: 1, duration: 0.5, ease: 'power1.out' }, '-=0.25')
      .to(q('.stroke'), { opacity: 0, duration: 0.3 }, '<')
      .from(q('.word'), { yPercent: 110, duration: 0.8 }, '<')
      .to(ref.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: 'expo.inOut' }, '+=0.25')
  }, { scope: ref })

  return (
    <div ref={ref} className="fixed inset-0 z-[90] flex items-center justify-center bg-night" style={{ clipPath: 'inset(0% 0% 0% 0%)' }}>
      <div className="flex flex-col items-center gap-5" dir="ltr">
        <svg viewBox="340 340 690 360" className="w-28" aria-hidden="true">
          <MarkGradient id="auren-intro" />
          <path className="fill" d={MARK_A} fill="url(#auren-intro)" opacity="0" />
          <path className="fill" d={MARK_SWOOSH} fill="url(#auren-intro)" opacity="0" />
          <path className="stroke" d={MARK_A} fill="none" stroke="#E8963A" strokeWidth="5" />
          <path className="stroke" d={MARK_SWOOSH} fill="none" stroke="#E8963A" strokeWidth="5" />
        </svg>
        <span className="block overflow-hidden"><span className="word block text-xl font-semibold tracking-[0.3em] text-bone/90">AUREN</span></span>
      </div>
    </div>
  )
}

function useIntro() {
  const [show] = useState(() => {
    if (reduced) return false
    try { return !sessionStorage.getItem('auren-intro') } catch { return true }
  })
  const [ready, setReady] = useState(!show)
  const done = () => {
    try { sessionStorage.setItem('auren-intro', '1') } catch { /* storage blocked */ }
    setReady(true)
  }
  return { show: show && !ready, ready, done }
}

/* ------------------------------ app ------------------------------ */
export default function App() {
  const [open, setOpen] = useState(false)
  const intro = useIntro()
  const root = useRef(null)

  // Lenis smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1 })
    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); lenis.destroy() }
  }, [])
  useEffect(() => {
    const l = window.__lenis
    if (!l) return
    if (open || !intro.ready) l.stop(); else l.start()
  }, [open, intro.ready])

  // Generic fade-up for anything marked data-reveal
  useGSAP(() => {
    if (reduced) return
    gsap.set('[data-reveal]', { autoAlpha: 0, y: 24 })
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 90%',
      once: true,
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 1 }),
    })
  }, { scope: root })

  const go = (id) => window.__lenis?.scrollTo(`#${id}`, { offset: -90, duration: 1.4 })
  const contact = () => setOpen(true)

  return (
    <div ref={root} className="relative min-h-screen">
      {intro.show && <Intro onDone={intro.done} />}
      <Nav go={go} contact={contact} />
      <main>
        <Hero go={go} contact={contact} ready={intro.ready} />
        <Offer />
        <Dashboard />
        <Process />
        <Pricing contact={contact} />
        <Faq />
        <Closing contact={contact} />
      </main>
      <Footer contact={contact} />
      <ContactModal open={open} onClose={() => setOpen(false)} />
    </div>
  )
}

function Container({ className, children }) {
  return <div className={cn('mx-auto w-full max-w-6xl px-5 md:px-8', className)}>{children}</div>
}

/* ------------------------------ nav ------------------------------ */
function Nav({ go, contact }) {
  const ref = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  useGSAP(() => {
    // hide while reading down, come back when scrolling up
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        setScrolled(self.scroll() > 40)
        const hide = self.direction === 1 && self.scroll() > 400
        gsap.to(ref.current, { yPercent: hide ? -100 : 0, duration: 0.6, ease: 'power3.out', overwrite: true })
      },
    })
  })
  return (
    <header ref={ref} className={cn(
      'fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500',
      scrolled ? 'border-bone/[0.06] bg-night/80 backdrop-blur-xl' : 'border-transparent',
    )}>
      <Container className="flex h-16 items-center justify-between md:h-20">
        <a href="#" aria-label="اورن" onClick={(e) => { e.preventDefault(); window.__lenis?.scrollTo(0, { duration: 1.4 }) }}>
          <Brand />
        </a>
        <nav className="hidden items-center gap-9 text-sm text-bone/55 md:flex">
          {NAV.map(([id, l]) => (
            <button key={id} onClick={() => go(id)} className="group relative cursor-pointer py-1 transition-colors hover:text-bone">
              {l}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-amber transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100" />
            </button>
          ))}
        </nav>
        <button onClick={contact} className="cursor-pointer rounded-full border border-bone/15 px-5 py-2 text-sm font-medium transition duration-500 hover:border-amber/60 hover:text-amber">
          همکاری
        </button>
      </Container>
    </header>
  )
}

/* ------------------------------ hero ------------------------------ */
function Hero({ go, contact, ready }) {
  const ref = useRef(null)
  const tl = useRef(null)

  const facts = [
    ['شروع قیمت', `${fa(6.5)} میلیون تومان`],
    ['داشبورد اختصاصی', 'در همه‌ی پلن‌ها'],
    ['ویرایش رایگان', `تا ${fa(8)} بار`],
  ]

  // hide everything until the intro is gone
  useGSAP(() => {
    if (reduced) return
    const q = gsap.utils.selector(ref)
    gsap.set([q('.h-eyebrow'), q('.h-sub'), q('.h-cta'), q('.h-fact')], { autoAlpha: 0, y: 20 })
    gsap.set(q('h1'), { autoAlpha: 0 })
    gsap.set(q('.h-arc'), { autoAlpha: 0, yPercent: 40 })
    gsap.set(q('.h-sweep'), { rotation: -40, autoAlpha: 0 })

    // scroll: content drifts up and fades, horizon sinks slower (parallax)
    gsap.to(q('.h-content'), { yPercent: -18, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom 30%', scrub: true } })
    gsap.to(q('.h-arc-wrap'), { y: 160, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })

    // glow follows the pointer a little
    const gx = gsap.quickTo(q('.horizon-glow')[0], 'x', { duration: 1.2, ease: 'power3' })
    const move = (e) => gx((e.clientX / window.innerWidth - 0.5) * 160)
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, { scope: ref })

  useGSAP(() => {
    if (!ready || reduced) return
    const q = gsap.utils.selector(ref)
    const play = () => {
      const split = SplitText.create(q('h1')[0], { type: 'lines', mask: 'lines' })
      tl.current = gsap.timeline({ defaults: { duration: 1.2 } })
        .set(q('h1'), { autoAlpha: 1 })
        .to(q('.h-arc'), { autoAlpha: 1, yPercent: 0, duration: 2.2, ease: 'expo.out' }, 0)
        .to(q('.h-eyebrow'), { autoAlpha: 1, y: 0 }, 0.15)
        .from(split.lines, { yPercent: 115, stagger: 0.12, duration: 1.4 }, 0.25)
        .to(q('.h-sub'), { autoAlpha: 1, y: 0 }, 0.6)
        .to(q('.h-cta'), { autoAlpha: 1, y: 0, stagger: 0.08 }, 0.75)
        .to(q('.h-fact'), { autoAlpha: 1, y: 0, stagger: 0.1 }, 0.9)
        .to(q('.h-sweep'), { autoAlpha: 1, duration: 0.6 }, 1.2)
        .to(q('.h-sweep'), { rotation: 40, duration: 7, ease: 'sine.inOut', repeat: -1, yoyo: true }, 1.2)
    }
    document.fonts.ready.then(play)
  }, { dependencies: [ready], scope: ref })

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden pt-36 md:pt-48">
      <div className="h-content relative z-10">
        <Container className="flex flex-col items-center text-center">
          <div className="h-eyebrow text-sm text-bone/50">طراحی سایت برای ادیتورها و کریتورها</div>
          <h1 className="mt-6 text-[2.6rem] font-extralight leading-[1.3] tracking-tight sm:text-6xl md:text-7xl">
            نمونه‌کارت حرفه‌ایه؛
            <br />
            <span className="font-extrabold text-warm">سایتت هم باید باشه.</span>
          </h1>
          <p className="h-sub mt-7 max-w-lg text-base leading-8 text-bone/55 md:text-lg">
            یک سایت پورتفولیو با داشبورد اختصاصی، طراحی‌شده برای اینکه کارفرما قبل از تماس، کارت رو ببینه و بهت اعتماد کنه.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <PrimaryButton className="h-cta" onClick={() => go('pricing')}>دیدن پلن‌ها <ArrowLeft className="h-4 w-4" /></PrimaryButton>
            <SecondaryButton className="h-cta" onClick={contact}>شروع همکاری</SecondaryButton>
          </div>
          <div className="mt-16 grid w-full max-w-2xl grid-cols-3 border-y hairline">
            {facts.map(([k, v], i) => (
              <div key={k} className={cn('h-fact px-2 py-5 md:py-6', i > 0 && 'border-r hairline')}>
                <div className="text-[11px] text-bone/40 md:text-xs">{k}</div>
                <div className="mt-1.5 text-sm font-semibold md:text-base">{v}</div>
              </div>
            ))}
          </div>
        </Container>
      </div>

      <div className="h-arc-wrap pointer-events-none relative mt-auto h-[26vh] min-h-[180px]">
        <div className="h-arc absolute inset-0">
          <div className="horizon-glow top-0" />
          <div className="horizon top-[45%]" />
          <div className="h-sweep horizon-sweep top-[45%]" />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ offer ------------------------------ */
// Descriptions light up word by word as they scroll through the viewport.
function Offer() {
  const ref = useRef(null)
  useGSAP(() => {
    if (reduced) return
    gsap.utils.toArray('.offer-row', ref.current).forEach((row) => {
      const split = SplitText.create(row.querySelector('p'), { type: 'words' })
      const st = { trigger: row, start: 'top 82%', end: 'top 45%', scrub: true }
      gsap.fromTo(split.words, { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: st })
      gsap.fromTo(row.querySelector('h3'), { opacity: 0.25, x: 30 }, { opacity: 1, x: 0, ease: 'none', scrollTrigger: st })
      gsap.fromTo(row.querySelector('.offer-n'), { color: 'rgba(242,240,238,.3)' }, { color: '#E8963A', ease: 'none', scrollTrigger: st })
      gsap.fromTo(row.querySelector('.offer-line'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: st })
    })
  }, { scope: ref })

  return (
    <section id="offer" ref={ref} className="py-28 md:py-36">
      <Container>
        <SectionHead index={pad(1)} label="امکانات" title={<>چیزی که سایتت <span className="text-warm">برات انجام می‌ده</span></>} />
        <div className="border-t hairline">
          {OFFER.map((o, i) => (
            <div key={o.t} className="offer-row relative grid grid-cols-[3rem_1fr] gap-x-4 gap-y-2 border-b hairline py-8 md:grid-cols-[5rem_16rem_1fr] md:items-baseline md:py-10">
              <span className="offer-line absolute inset-x-0 -bottom-px h-px origin-right bg-gradient-to-l from-amber/70 via-ember/40 to-transparent" />
              <span className="offer-n text-sm tabular-nums">{pad(i + 1)}</span>
              <h3 className="text-xl font-bold md:text-2xl">{o.t}</h3>
              <p className="col-start-2 leading-8 text-bone/70 md:col-start-3">{o.d}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------ dashboard ------------------------------ */
// The mock tilts back like a screen being set down, then flattens as you scroll to it.
function Dashboard() {
  const ref = useRef(null)
  const bars = [34, 48, 41, 62, 55, 70, 58, 76, 68, 84, 79, 92]
  const kpis = [['بازدید این ماه', 18420], ['نمونه‌کار', 46], ['درخواست همکاری', 12], ['فاکتور پرداخت‌شده', 9]]
  const caps = [
    ['اضافه کردن نمونه‌کار', 'همه‌ی پلن‌ها'],
    ['فیدبک و تغییر محتوا', 'پروفشنال و استودیو'],
    ['مدیریت مشتری و فاکتور', 'فقط استودیو'],
  ]

  useGSAP(() => {
    if (reduced) return
    const q = gsap.utils.selector(ref)
    gsap.fromTo(q('.dash'), { rotateX: 28, scale: 0.88, y: 80, opacity: 0.4 }, {
      rotateX: 0, scale: 1, y: 0, opacity: 1, ease: 'none',
      scrollTrigger: { trigger: q('.dash-wrap')[0], start: 'top 95%', end: 'top 25%', scrub: 1 },
    })
    // numbers count up once the screen is flat
    q('[data-count]').forEach((el) => {
      const end = Number(el.dataset.count)
      const o = { v: 0 }
      gsap.to(o, {
        v: end, duration: 2, ease: 'power3.out',
        onUpdate: () => { el.textContent = fa(Math.round(o.v)) },
        scrollTrigger: { trigger: el, start: 'top 75%', once: true },
      })
    })
    gsap.from(q('.bar'), {
      scaleY: 0, stagger: 0.05, duration: 1.2, transformOrigin: 'bottom',
      scrollTrigger: { trigger: q('.bars')[0], start: 'top 80%', once: true },
    })
    gsap.from(q('.fb'), {
      x: -24, autoAlpha: 0, stagger: 0.12, duration: 0.9,
      scrollTrigger: { trigger: q('.fbs')[0], start: 'top 80%', once: true },
    })
    gsap.from(q('.side-active'), {
      scaleX: 0, transformOrigin: 'right', duration: 1,
      scrollTrigger: { trigger: q('.dash')[0], start: 'top 60%', once: true },
    })
  }, { scope: ref })

  return (
    <section id="dashboard" ref={ref} className="relative py-28 md:py-36">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-[420px] max-w-4xl -translate-y-1/2 rounded-full bg-ember/[0.12] blur-[140px]" />
      <Container className="relative">
        <SectionHead index={pad(2)} label="داشبورد" title={<>سایتت رو <span className="text-warm">خودت</span> اداره می‌کنی</>} sub="هر پلن یک داشبورد داره؛ هرچی پلن بالاتر، کنترل بیشتر." />
        <div className="dash-wrap" style={{ perspective: '1400px' }}>
          <div className="dash overflow-hidden rounded-2xl border hairline bg-[#100c0a] shadow-[0_50px_120px_-40px_rgba(207,74,31,.45)]" style={{ transformOrigin: 'center top' }}>
            <div className="flex items-center justify-between border-b hairline px-5 py-3">
              <span className="text-xs text-bone/35" dir="ltr">yourname.com/dashboard</span>
              <span className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-bone/15" /><i className="h-2 w-2 rounded-full bg-bone/15" /><i className="h-2 w-2 rounded-full bg-bone/15" /></span>
            </div>
            <div className="grid md:grid-cols-[190px_1fr]">
              <aside className="hidden border-l hairline p-4 text-sm md:block">
                {['نمای کلی', 'نمونه‌کارها', 'فیدبک‌ها', 'مشتری‌ها', 'فاکتورها'].map((l, i) => (
                  <div key={l} className={cn('relative rounded-lg px-3 py-2.5', i === 1 ? 'text-bone' : 'text-bone/40')}>
                    {i === 1 && <span className="side-active absolute inset-0 rounded-lg bg-bone/[0.06]" />}
                    <span className="relative">{l}</span>
                  </div>
                ))}
              </aside>
              <div className="space-y-4 p-4 md:p-6">
                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border hairline bg-bone/[0.06] lg:grid-cols-4">
                  {kpis.map(([l, v]) => (
                    <div key={l} className="bg-[#100c0a] p-4">
                      <div className="text-xs text-bone/40">{l}</div>
                      <div className="mt-2 text-2xl font-bold tabular-nums" data-count={v}>{fa(v)}</div>
                    </div>
                  ))}
                </div>
                <div className="grid gap-4 lg:grid-cols-[1fr_250px]">
                  <div className="rounded-xl border hairline p-4">
                    <div className="mb-5 flex items-center justify-between text-xs text-bone/40"><span>بازدید پورتفولیو</span><span>۱۲ ماه اخیر</span></div>
                    <div className="bars flex h-36 items-end gap-1.5">
                      {bars.map((h, i) => (
                        <div
                          key={i}
                          style={{ height: `${h}%` }}
                          className={cn('bar flex-1 rounded-sm', i === bars.length - 1 ? 'bg-gradient-to-t from-ember to-amber' : 'bg-bone/[0.12]')}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="fbs rounded-xl border hairline p-4">
                    <div className="mb-3 text-xs text-bone/40">آخرین فیدبک‌ها</div>
                    {[['کالر ورژن دوم بهتره', 'پروژه‌ی تیزر'], ['تایم‌لاین تأیید شد', 'ویدیوی یوتیوب'], ['ریتم اول کار رو تندتر کن', 'ریلز']].map(([t, s]) => (
                      <div key={t} className="fb border-b hairline py-2.5 text-sm last:border-0">
                        <div className="text-bone/80">{t}</div>
                        <div className="mt-0.5 text-xs text-bone/35">{s}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border hairline bg-bone/[0.06] md:grid-cols-3">
          {caps.map(([t, p]) => (
            <div key={t} data-reveal className="bg-night p-5">
              <div className="font-semibold">{t}</div>
              <div className="mt-1 text-sm text-amber/80">{p}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------ process ------------------------------ */
// One continuous line fills with the scroll; each step wakes up as the line reaches it.
function Process() {
  const ref = useRef(null)
  useGSAP(() => {
    if (reduced) return
    const q = gsap.utils.selector(ref)
    q('.step').forEach((step) => {
      const st = { trigger: step, start: 'top 85%', end: 'top 55%', scrub: true }
      gsap.fromTo(step.querySelector('.step-line'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: st })
      gsap.fromTo(step.querySelectorAll('.step-fade'), { opacity: 0.15, y: 16 }, { opacity: 1, y: 0, stagger: 0.1, ease: 'none', scrollTrigger: st })
    })
  }, { scope: ref })

  return (
    <section id="process" ref={ref} className="py-28 md:py-36">
      <Container>
        <SectionHead index={pad(3)} label="روند کار" title={<>از اولین پیام تا <span className="text-warm">آنلاین شدن</span></>} />
        <div className="grid gap-10 md:grid-cols-4 md:gap-6">
          {STEPS.map((s, i) => (
            <div key={s.t} className="step relative border-t hairline pt-6" style={{ '--i': i }}>
              <span className="step-line absolute -top-px right-0 h-px w-full origin-right bg-gradient-to-l from-amber to-ember" />
              <div className="step-fade text-sm text-amber tabular-nums">{pad(i + 1)}</div>
              <h3 className="step-fade mt-3 text-xl font-bold">{s.t}</h3>
              <p className="step-fade mt-2 leading-7 text-bone/50">{s.d}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------ pricing ------------------------------ */
function Pricing({ contact }) {
  const ref = useRef(null)
  useGSAP(() => {
    if (reduced) return
    const q = gsap.utils.selector(ref)
    gsap.from(q('.plan'), {
      y: 90, autoAlpha: 0, stagger: 0.14, duration: 1.4,
      scrollTrigger: { trigger: q('.plans')[0], start: 'top 85%', once: true },
    })
    gsap.from(q('.plan li'), {
      x: 20, autoAlpha: 0, stagger: 0.03, duration: 0.8,
      scrollTrigger: { trigger: q('.plans')[0], start: 'top 65%', once: true },
    })
  }, { scope: ref })

  // soft light that follows the pointer on the recommended plan
  const glow = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <section id="pricing" ref={ref} className="relative py-28 md:py-36">
      <Container>
        <SectionHead index={pad(4)} label="قیمت‌ها" title={<>یک پلن، <span className="text-warm">متناسب با کارت</span></>} sub="همه‌ی قیمت‌ها به تومان و پرداخت یک‌باره است." />
        <div className="plans grid gap-5 lg:grid-cols-3">
          {PLANS.map((p) => (
            <article
              key={p.name}
              onMouseMove={p.featured ? glow : undefined}
              className={cn(
                'plan group relative flex h-full flex-col overflow-hidden rounded-3xl p-7 transition-[border-color,transform] duration-700 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 md:p-8',
                p.featured
                  ? 'ring-warm bg-gradient-to-b from-[#24120b] to-[#120c0a] shadow-[0_40px_100px_-40px_rgba(207,74,31,.7)]'
                  : 'border hairline bg-bone/[0.02] hover:border-bone/20',
              )}
            >
              {p.featured && (
                <span
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  style={{ background: 'radial-gradient(420px circle at var(--x) var(--y), rgba(232,150,58,.12), transparent 60%)' }}
                />
              )}
              <div className="relative flex items-center justify-between">
                <span className="text-xs tracking-wide text-bone/40" dir="ltr">{p.name}</span>
                {p.featured && <span className="rounded-full bg-amber/15 px-3 py-1 text-xs text-amber">پیشنهاد ما</span>}
              </div>
              <h3 className="relative mt-3 text-2xl font-bold">{p.fa}</h3>
              <p className="relative mt-2 min-h-14 text-sm leading-7 text-bone/50">{p.for}</p>

              <div className="relative my-7 border-y hairline py-6">
                <span className={cn('text-4xl font-extrabold tracking-tight tabular-nums', p.featured && 'text-warm')}>{fa(p.price)}</span>
                <span className="mr-2 text-sm text-bone/45">تومان</span>
              </div>

              <ul className="relative flex-1 space-y-3.5">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[15px] leading-7 text-bone/75">
                    <span className={cn('mt-[13px] h-px w-3 shrink-0', p.featured ? 'bg-amber' : 'bg-bone/30')} />
                    {f}
                  </li>
                ))}
              </ul>

              {p.featured
                ? <PrimaryButton onClick={contact} className="relative mt-9 w-full">همکاری روی این پلن</PrimaryButton>
                : <SecondaryButton onClick={contact} className="relative mt-9 w-full">همکاری روی این پلن</SecondaryButton>}
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------ faq ------------------------------ */
function Faq() {
  const [o, setO] = useState(0)
  return (
    <section id="faq" className="py-28 md:py-36">
      <Container className="grid gap-12 md:grid-cols-[1fr_1.6fr]">
        <SectionHead index={pad(5)} label="سوالات" title={<>قبل از <span className="text-warm">شروع</span></>} sub="سوالت اینجا نیست؟ از دکمه‌ی همکاری مستقیم بپرس." />
        <div className="border-t hairline">
          {FAQ.map((f, i) => (
            <div key={f.q} data-reveal className="border-b hairline">
              <button onClick={() => setO(o === i ? -1 : i)} aria-expanded={o === i} className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-right text-lg font-semibold">
                <span className={cn('transition-colors duration-300', o === i ? 'text-bone' : 'text-bone/75 group-hover:text-bone')}>{f.q}</span>
                <span className="relative h-3 w-3 shrink-0">
                  <span className={cn('absolute top-1/2 h-px w-3 transition-colors', o === i ? 'bg-amber' : 'bg-bone/60')} />
                  <span className={cn('absolute top-1/2 h-px w-3 bg-bone/60 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)]', o === i ? 'rotate-0 opacity-0' : 'rotate-90')} />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {o === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                    <motion.p initial={{ y: -8 }} animate={{ y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="pb-6 leading-8 text-bone/55">{f.a}</motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------ closing ------------------------------ */
// The horizon rises as you reach the end of the page.
function Closing({ contact }) {
  const ref = useRef(null)
  useGSAP(() => {
    if (reduced) return
    const q = gsap.utils.selector(ref)
    gsap.fromTo(q('.c-arc'), { yPercent: 70, opacity: 0.3 }, {
      yPercent: 0, opacity: 1, ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom bottom', scrub: true },
    })
  }, { scope: ref })

  return (
    <section ref={ref} className="relative overflow-hidden pb-48 pt-20 md:pb-64">
      <Container className="relative z-10 text-center">
        <SplitReveal className="text-4xl font-extralight leading-[1.4] tracking-tight md:text-6xl">
          سایت بعدی‌ات رو
          <br />
          <span className="font-extrabold text-warm">با هم بسازیم.</span>
        </SplitReveal>
        <div data-reveal className="mt-10">
          <PrimaryButton onClick={contact}>همکاری <ArrowLeft className="h-4 w-4" /></PrimaryButton>
        </div>
      </Container>
      <div className="c-arc pointer-events-none absolute inset-x-0 bottom-0 h-40">
        <div className="horizon-glow top-0" />
        <div className="horizon top-[60%]" />
      </div>
    </section>
  )
}

function Footer({ contact }) {
  return (
    <footer className="border-t hairline">
      <Container className="flex flex-col items-center justify-between gap-4 py-8 text-sm text-bone/40 md:flex-row">
        <Brand className="text-bone/85" />
        <button onClick={contact} className="cursor-pointer transition hover:text-bone">تلگرام · واتساپ</button>
        <span>© {pad(new Date().getFullYear())} اورن</span>
      </Container>
    </footer>
  )
}

/* ------------------------------ contact ------------------------------ */
function ContactModal({ open, onClose }) {
  const [copied, setCopied] = useState('')
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])

  const items = [
    { key: 'tg', label: 'تلگرام', value: `@${CONTACT.telegram}`, href: `https://t.me/${CONTACT.telegram}`, Icon: TelegramIcon },
    { key: 'wa', label: 'واتساپ', value: CONTACT.whatsapp, href: `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}`, Icon: WhatsappIcon },
  ]
  const copy = async (k, v) => {
    try { await navigator.clipboard.writeText(v) } catch { /* clipboard blocked */ }
    setCopied(k); setTimeout(() => setCopied(''), 1600)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div onClick={onClose} className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
          <motion.div
            role="dialog" aria-modal="true" aria-label="راه‌های ارتباطی"
            initial={{ opacity: 0, y: 40, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="ring-warm relative w-full max-w-md rounded-3xl bg-gradient-to-b from-[#1d0f0a] to-[#100b09] p-7"
          >
            <button onClick={onClose} aria-label="بستن" className="absolute left-5 top-5 cursor-pointer text-bone/40 transition duration-300 hover:rotate-90 hover:text-bone"><X className="h-5 w-5" /></button>
            <h3 className="text-2xl font-bold">همکاری</h3>
            <p className="mt-2 text-sm leading-7 text-bone/50">از هر کدوم راحت‌تری پیام بده؛ پلن و جزئیات رو همون‌جا هماهنگ می‌کنیم.</p>
            <div className="mt-7 divide-y divide-bone/[0.08] border-y hairline">
              {items.map(({ key, label, value, href, Icon }, i) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-4 py-4"
                >
                  <a href={href} target="_blank" rel="noreferrer" className="group flex flex-1 items-center gap-4">
                    <Icon className="h-5 w-5 text-bone/50 transition duration-300 group-hover:scale-110 group-hover:text-amber" />
                    <span className="flex-1">
                      <span className="block text-xs text-bone/40">{label}</span>
                      <span className="block text-right font-semibold transition group-hover:text-amber" dir="ltr">{value}</span>
                    </span>
                  </a>
                  <button onClick={() => copy(key, value)} aria-label={`کپی ${label}`} className="cursor-pointer rounded-full p-2 text-bone/40 transition hover:bg-bone/5 hover:text-bone">
                    {copied === key ? <Check className="h-4 w-4 text-amber" /> : <Copy className="h-4 w-4" />}
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
