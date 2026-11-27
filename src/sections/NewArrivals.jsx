import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/content'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import SmartImage from '../components/SmartImage'

export default function NewArrivals() {
  return (
    <section id="new-arrivals" className="section-pad bg-ivory">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="01 / New Arrivals"
            title={<>The new edit, <span className="italic text-blush-deep">in focus.</span></>}
            description="A sample lookbook of imagined categories — elegant tops, easy dresses, considered co-ords and modern occasion pieces. Imagery and descriptions are illustrative, not real store inventory."
          />
          <Reveal delay={2} className="shrink-0">
            <Link to="/#collections" className="link-line border-b border-charcoal/20 pb-2">
              View all collections
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-18 lg:grid-cols-3 lg:gap-x-8">
          {products.map((product, index) => (
            <Reveal key={product.slug} delay={(index % 3) + 1}>
              <article className="group">
                <Link
                  to={`/collection/${product.slug}`}
                  className="relative block aspect-[4/5] overflow-hidden bg-sand"
                  aria-label={`View ${product.name} collection concept`}
                >
                  <SmartImage
                    src={product.image}
                    alt={product.alt}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-ivory/85 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.2em] text-charcoal backdrop-blur-sm">
                    {String(index + 1).padStart(2, '0')} / 06
                  </span>

                  <span className="absolute inset-x-4 bottom-4 flex translate-y-3 items-center justify-center rounded-full bg-charcoal/90 py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    View the edit
                    <ArrowUpRight size={14} strokeWidth={1.5} className="ml-2" />
                  </span>
                </Link>

                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-[1.9rem] leading-none sm:text-[2.1rem]">
                      <Link
                        to={`/collection/${product.slug}`}
                        className="transition-colors duration-300 hover:text-blush-deep"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-3 max-w-xs text-[13px] leading-6 text-mauve">
                      {product.description}
                    </p>
                  </div>
                  <Link
                    to={`/collection/${product.slug}`}
                    aria-label={`View ${product.name} collection`}
                    className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-charcoal/15 transition-all duration-300 hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                  >
                    <ArrowUpRight size={16} strokeWidth={1.4} />
                  </Link>
                </div>

                <Link
                  to={`/collection/${product.slug}`}
                  className="mt-5 inline-flex items-center gap-2 border-b border-charcoal/25 pb-1.5 text-[10px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 hover:border-blush-deep hover:text-blush-deep"
                >
                  View Collection
                  <ArrowUpRight size={13} strokeWidth={1.5} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
