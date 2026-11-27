import { Expand } from 'lucide-react'
import { Link } from 'react-router-dom'
import { gallery } from '../data/content'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import SmartImage from '../components/SmartImage'
import { useUI } from '../components/UIContext'

export default function Gallery() {
  const { openLightbox } = useUI()

  return (
    <section id="inspiration" className="section-pad bg-ivory">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="04 / Fashion Inspiration"
            title={<>An editorial <span className="italic text-blush-deep">moodboard.</span></>}
            description="Everyday looks, modern outfits, casual styling and occasion wear — a visual moodboard of the directions this boutique could explore."
          />
          <Reveal delay={2} className="shrink-0">
            <Link to="/#collections" className="link-line border-b border-charcoal/20 pb-2">
              See the collections
              <Expand size={14} strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 columns-2 gap-4 sm:gap-5 lg:columns-4">
          {gallery.map((item, index) => (
            <Reveal key={`${item.image}-${index}`} delay={(index % 4) + 1} className="mb-4 break-inside-avoid sm:mb-5">
              <button
                type="button"
                onClick={() => openLightbox(gallery, index)}
                aria-label={`View larger image: ${item.label}`}
                className="group relative block w-full overflow-hidden bg-sand text-left"
              >
                <SmartImage
                  src={item.image}
                  alt={item.alt}
                  className={`w-full ${item.ratio}`}
                  imgClassName="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.08]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />

                <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-ivory">
                  <span className="font-display text-xl italic leading-none sm:text-2xl">
                    {item.label}
                  </span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/40 opacity-0 transition-all duration-500 group-hover:opacity-100">
                    <Expand size={13} strokeWidth={1.5} />
                  </span>
                </span>

                <span className="absolute left-4 top-4 text-[9px] uppercase tracking-[0.24em] text-ivory/80">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-9 text-center">
          <p className="text-[10px] uppercase tracking-[0.24em] text-mauve">
            Select an image to view · illustrative photography
          </p>
        </Reveal>
      </div>
    </section>
  )
}
