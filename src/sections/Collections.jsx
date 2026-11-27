import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { collections } from '../data/content'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import SmartImage from '../components/SmartImage'

export default function Collections() {
  return (
    <section id="collections" className="section-pad relative overflow-hidden bg-charcoal text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 size-[28rem] rounded-full border border-white/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-[38%] size-[20rem] rounded-full border border-white/5"
      />

      <div className="shell relative">
        <SectionHeading
          light
          eyebrow="02 / Shop by Collection"
          title={<>Shop by <span className="italic text-blush">collection.</span></>}
          description="Four imagined edit directions, each with its own mood. Explore how the boutique could be organised around the way you dress."
          align="center"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-18 lg:gap-7">
          {collections.map((collection, index) => (
            <Reveal key={collection.slug} delay={(index % 2) + 1}>
              <Link
                to={`/collection/${collection.slug}`}
                className="group relative block aspect-[6/5] overflow-hidden bg-ink sm:aspect-[5/4]"
              >
                <SmartImage
                  src={collection.image}
                  alt={collection.alt}
                  className="absolute inset-0 h-full w-full"
                  imgClassName="h-full w-full object-cover object-center transition-transform duration-[1600ms] ease-out group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-ink/10 transition-opacity duration-500 group-hover:from-ink/90" />

                <span className="absolute left-5 top-5 rounded-full border border-white/30 px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-ivory/85 backdrop-blur-sm sm:left-7 sm:top-7">
                  0{index + 1}
                </span>

                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
                  <div>
                    <p className="mb-2 text-[10px] uppercase tracking-[0.24em] text-blush">
                      Collection
                    </p>
                    <h3 className="text-[2.1rem] leading-none sm:text-[2.8rem]">
                      {collection.name}
                    </h3>
                    <p className="mt-2 max-w-xs text-xs text-ivory/65 sm:text-sm">
                      {collection.caption}
                    </p>
                  </div>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/40 bg-white/5 text-ivory backdrop-blur-sm transition-all duration-500 group-hover:border-blush group-hover:bg-blush group-hover:text-charcoal sm:size-14">
                    <ArrowUpRight size={19} strokeWidth={1.4} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <p className="text-[10px] uppercase tracking-[0.24em] text-ivory/65">
            Sample photography · collection names are concept ideas
          </p>
        </Reveal>
      </div>
    </section>
  )
}
