import { ArrowUpRight, Quote } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'

export default function BrandStory() {
  return (
    <section id="about" className="section-pad overflow-hidden bg-ivory-deep">
      <div className="shell grid items-center gap-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-24">
        <Reveal className="relative mx-auto w-full max-w-lg lg:mx-0">
          <div className="relative aspect-[4/5] overflow-hidden bg-sand">
            <SmartImage
              src="/images/brand-story.webp"
              alt="Illustrative boutique fashion image of curated women’s clothing"
              className="h-full w-full"
              imgClassName="h-full w-full object-cover"
            />
          </div>

          <div className="absolute -bottom-10 -right-2 hidden aspect-square w-[42%] overflow-hidden border-[6px] border-ivory-deep bg-sand shadow-xl sm:block lg:-right-8">
            <SmartImage
              src="/images/hero-detail.webp"
              alt="Illustrative detail of styled contemporary fashion"
              className="h-full w-full"
              imgClassName="h-full w-full object-cover"
            />
          </div>

          <div className="absolute -left-4 top-8 hidden rotate-180 bg-ivory-deep px-2 py-3 text-[9px] uppercase tracking-[0.4em] text-mauve [writing-mode:vertical-rl] lg:block">
            A study in style
          </div>

          <div className="absolute -top-5 -right-4 size-24 rounded-full border border-blush-deep/50 sm:size-36" />
        </Reveal>

        <div className="lg:pl-2">
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-blush-deep" />
              <p className="eyebrow">03 / Our point of view</p>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <h2 className="display-title max-w-xl">
              Fashion Is More Than <span className="italic text-blush-deep">What You Wear.</span>
            </h2>
          </Reveal>

          <Reveal delay={2}>
            <Quote size={30} strokeWidth={1} className="mt-8 text-blush-deep/70" />
            <p className="mt-4 text-sm leading-8 text-mauve sm:text-[15px] sm:leading-9">
              Fashion Icon is imagined as a place where contemporary women's western wear feels
              approachable and personal. This preview explores a style language built on easy
              silhouettes, gentle contrast and pieces that can move with you — from an ordinary
              Tuesday to a plan you have been looking forward to.
            </p>
            <p className="mt-5 text-sm leading-8 text-mauve sm:text-[15px] sm:leading-9">
              The collections shown here are illustrative concepts, ready to be shaped around real
              photographs and the store's own point of view.
            </p>
          </Reveal>

          <Reveal delay={3}>
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-charcoal/10 py-5">
              {['Ease', 'Individuality', 'Confidence'].map((word, index) => (
                <span key={word} className="flex items-center gap-5">
                  <span className="font-display text-2xl italic text-charcoal">{word}</span>
                  {index < 2 && <span className="size-1 rotate-45 bg-blush-deep" />}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={3}>
            <Link to="/#collections" className="btn-outline mt-9">
              Explore the collections
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
