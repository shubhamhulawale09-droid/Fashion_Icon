import { ArrowLeft, ArrowUpRight, MessageCircle } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { collections, products } from '../data/content'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import { useUI } from '../components/UIContext'

const fallbackStory =
  'An imagined direction for Fashion Icon, built around sample photography and concept styling. Real inventory, images and availability can be added once the store shares them.'

export default function CollectionDetail() {
  const { slug } = useParams()
  const { openPlaceholder, openLightbox } = useUI()

  const product = products.find((item) => item.slug === slug)
  const collection = collections.find((item) => item.slug === slug)
  const item = product || collection

  if (!item) return <Navigate to="/" replace />

  const title = item.name
  const looks =
    product?.looks || [collection.image, '/images/gallery-modern.webp', '/images/gallery-occasion.webp']
  const galleryItems = looks.map((image, index) => ({
    image,
    label: `${title} · Look 0${index + 1}`,
    alt: `Illustrative look ${index + 1} for ${title}`,
  }))

  return (
    <main id="main-content" className="bg-ivory pt-[76px] lg:pt-[88px]">
      <section className="relative overflow-hidden bg-ivory-deep py-16 sm:py-24">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-mauve">
                <Link to="/" className="transition-colors hover:text-charcoal">Home</Link>
                <span>/</span>
                <Link to="/#collections" className="transition-colors hover:text-charcoal">Collections</Link>
                <span>/</span>
                <span className="text-charcoal">{title}</span>
              </nav>
            </Reveal>

            <Reveal delay={1}>
              <p className="eyebrow mb-5">Concept collection · sample imagery</p>
              <h1 className="display-title max-w-xl">
                {title.split(' ').length > 1 ? (
                  <>
                    {title.split(' ').slice(0, -1).join(' ')}{' '}
                    <span className="italic text-blush-deep">{title.split(' ').at(-1)}</span>
                  </>
                ) : (
                  title
                )}
              </h1>
            </Reveal>

            <Reveal delay={2}>
              <p className="mt-7 max-w-xl text-sm leading-8 text-mauve sm:text-[15px]">
                {product?.story || fallbackStory}
              </p>
            </Reveal>

            <Reveal delay={3}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() =>
                    openPlaceholder(
                      `Enquire about ${title}`,
                      'This enquiry button is a concept placeholder. Real contact details can be connected once confirmed by the store owner.',
                    )
                  }
                  className="btn-dark"
                >
                  <MessageCircle size={15} strokeWidth={1.5} />
                  Enquire about this edit
                  <ArrowUpRight size={14} strokeWidth={1.5} />
                </button>
                <Link to="/#collections" className="btn-outline">
                  <ArrowLeft size={14} strokeWidth={1.5} />
                  Back to collections
                </Link>
              </div>
            </Reveal>

            <Reveal delay={3}>
              <p className="mt-8 text-[10px] uppercase tracking-[0.22em] text-mauve/80">
                Illustrative styling concept · not actual store inventory
              </p>
            </Reveal>
          </div>

          <Reveal delay={1}>
            <div className="relative mx-auto w-full max-w-xl">
              <div className="aspect-[4/5] overflow-hidden bg-sand">
                <SmartImage
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                  loading="eager"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 hidden size-32 border-l border-t border-blush-deep sm:block" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow mb-4">The moodboard</p>
                <h2 className="text-4xl sm:text-5xl">A closer <span className="italic text-blush-deep">look.</span></h2>
              </div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-mauve">
                Select an image to enlarge
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
            {galleryItems.map((galleryItem, index) => (
              <Reveal key={galleryItem.image} delay={index + 1}>
                <button
                  type="button"
                  onClick={() => openLightbox(galleryItems, index)}
                  className="group relative block aspect-[4/5] w-full overflow-hidden bg-sand"
                  aria-label={`Enlarge ${galleryItem.label}`}
                >
                  <SmartImage
                    src={galleryItem.image}
                    alt={galleryItem.alt}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-50 transition-opacity group-hover:opacity-80" />
                  <span className="absolute bottom-5 left-5 font-display text-2xl italic text-ivory">
                    {galleryItem.label.split('·')[1]?.trim()}
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-charcoal/8 bg-ivory-deep py-14">
        <div className="shell">
          <Reveal>
            <p className="eyebrow mb-6 text-center">Continue exploring</p>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
              {collections
                .filter((entry) => entry.slug !== slug)
                .map((entry) => (
                  <Link
                    key={entry.slug}
                    to={`/collection/${entry.slug}`}
                    className="link-line border-b border-charcoal/20 pb-1"
                  >
                    {entry.name}
                    <ArrowUpRight size={13} strokeWidth={1.5} />
                  </Link>
                ))}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
