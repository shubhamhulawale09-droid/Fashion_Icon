import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SmartImage from '../components/SmartImage'

export default function Hero() {
  return (
    <section className="grain relative isolate min-h-[100svh] overflow-hidden bg-ink text-ivory">
      <SmartImage
        src="/images/hero-editorial.webp"
        alt="Illustrative editorial fashion photograph of contemporary women’s western wear"
        className="absolute inset-0 h-full w-full"
        imgClassName="h-full w-full object-cover object-[68%_center] scale-105"
        loading="eager"
        fetchPriority="high"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-ink/88 via-ink/45 to-ink/5" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20" />

      <div className="pointer-events-none absolute inset-4 border border-white/15 sm:inset-7 lg:inset-10" />

      <div className="pointer-events-none absolute right-[7%] top-1/2 hidden -translate-y-1/2 lg:block">
        <div className="flex items-center gap-4 text-[9px] uppercase tracking-[0.4em] text-ivory/70 [writing-mode:vertical-rl]">
          <span className="h-14 w-px bg-blush/70" />
          Sanpada · Navi Mumbai
        </div>
      </div>

      <div className="shell relative z-10 flex min-h-[100svh] flex-col justify-end pb-24 pt-40 sm:pb-28 lg:pb-32">
        <div className="max-w-3xl">
          <div className="mb-7 flex items-center gap-4">
            <span className="h-px w-10 bg-blush" />
            <p className="text-[10px] font-medium uppercase tracking-[0.38em] text-blush sm:text-[11px]">
              Contemporary women’s western wear
            </p>
          </div>

          <h1 className="font-display text-[3.1rem] leading-[0.98] tracking-[-0.025em] sm:text-6xl md:text-[5.2rem] lg:text-[6.6rem]">
            <span className="block">Style That Speaks.</span>
            <span className="block italic text-blush">Confidence That Lasts.</span>
          </h1>

          <p className="mt-7 max-w-lg text-sm leading-7 text-ivory/75 sm:text-base sm:leading-8">
            Discover contemporary fashion and effortless styles for every occasion.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/#collections" className="btn-light sm:min-w-56">
              Explore Collection
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
            <Link to="/#new-arrivals" className="btn-light sm:min-w-56">
              Discover New Arrivals
              <ArrowDown size={15} strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        <div className="mt-16 flex items-end justify-between gap-6 border-t border-white/20 pt-6 sm:mt-20">
          <div className="flex items-center gap-3 text-[9px] uppercase tracking-[0.3em] text-ivory/65 sm:text-[10px]">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-pulse-soft rounded-full bg-blush" />
              <span className="relative inline-flex size-2 rounded-full bg-blush" />
            </span>
            Concept preview · sample imagery
          </div>
          <a
            href="#new-arrivals"
            className="hidden items-center gap-3 text-[9px] uppercase tracking-[0.3em] text-ivory/60 transition-colors hover:text-ivory sm:flex"
          >
            Scroll to explore
            <span className="h-px w-12 bg-blush/70" />
          </a>
        </div>
      </div>
    </section>
  )
}
