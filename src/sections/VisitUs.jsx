import { ArrowUpRight, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import { store } from '../data/content'
import Reveal from '../components/Reveal'
import { useUI } from '../components/UIContext'

function MapPlaceholder({ onOpen }) {
  return (
    <div className="relative min-h-[400px] overflow-hidden bg-[#eee7dc] lg:min-h-[560px]">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(0deg, rgba(43,41,38,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(43,41,38,0.07) 1px, transparent 1px)',
          backgroundSize: '54px 54px',
        }}
      />
      <div aria-hidden="true" className="absolute inset-y-0 left-[18%] w-3 -rotate-12 bg-white/70" />
      <div aria-hidden="true" className="absolute inset-y-0 right-[22%] w-4 rotate-6 bg-white/70" />
      <div aria-hidden="true" className="absolute left-0 right-0 top-[38%] h-4 -rotate-3 bg-white/70" />
      <div aria-hidden="true" className="absolute left-0 right-0 bottom-[26%] h-3 rotate-2 bg-white/60" />

      <span className="absolute left-5 top-5 rounded-full border border-charcoal/15 bg-ivory/85 px-4 py-2 text-[9px] font-medium uppercase tracking-[0.24em] text-mauve backdrop-blur-sm">
        Map placeholder
      </span>
      <span className="absolute right-[8%] top-[24%] rotate-6 font-body text-[9px] uppercase tracking-[0.3em] text-charcoal/30">
        Sanpada
      </span>
      <span className="absolute bottom-[34%] left-[8%] -rotate-3 font-body text-[9px] uppercase tracking-[0.3em] text-charcoal/30">
        Sector 17
      </span>

      <button
        type="button"
        onClick={onOpen}
        aria-label="Map location details are pending confirmation"
        className="group absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
      >
        <span className="relative grid size-16 place-items-center rounded-full bg-charcoal text-blush shadow-[0_20px_50px_-20px_rgba(27,26,24,0.8)] transition-transform duration-500 group-hover:-translate-y-2">
          <span className="absolute inset-0 animate-pulse-soft rounded-full border border-charcoal/30" />
          <MapPin size={24} strokeWidth={1.3} />
        </span>
        <span className="mt-4 rounded-full bg-ivory px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-charcoal shadow-md">
          Fashion Icon
        </span>
      </button>

      <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-4 bg-ivory/90 px-5 py-4 backdrop-blur-sm sm:inset-x-8 sm:bottom-8">
        <div>
          <p className="text-[9px] uppercase tracking-[0.24em] text-mauve">
            Approximate area
          </p>
          <p className="mt-1 font-display text-xl">
            Sanpada, Sector 17 <span className="italic text-blush-deep">· Navi Mumbai</span>
          </p>
        </div>
        <button
          type="button"
          onClick={onOpen}
          className="grid size-10 shrink-0 place-items-center rounded-full border border-charcoal/15 transition-colors hover:bg-charcoal hover:text-ivory"
          aria-label="Directions link placeholder"
        >
          <Navigation size={16} strokeWidth={1.4} />
        </button>
      </div>
    </div>
  )
}

export default function VisitUs() {
  const { openPlaceholder } = useUI()

  const openMapPlaceholder = () =>
    openPlaceholder(
      'Map link to be confirmed',
      'An exact map link and street address can be added here once the store owner confirms the preferred location details.',
    )

  return (
    <section id="contact" className="grain relative overflow-hidden bg-charcoal text-ivory">
      <div className="shell section-pad relative grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-blush" />
              <p className="eyebrow !text-blush">06 / Find us</p>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <h2 className="display-title">Visit Our <span className="italic text-blush">Store.</span></h2>
          </Reveal>

          <Reveal delay={2}>
            <p className="mt-8 font-display text-4xl italic text-ivory sm:text-5xl">Fashion Icon</p>
            <address className="mt-5 not-italic text-sm leading-8 text-ivory/70 sm:text-base">
              {store.area}
              <br />
              {store.city}
            </address>
          </Reveal>

          <Reveal delay={2}>
            <div className="mt-9 space-y-4 border-y border-white/15 py-7">
              <button
                type="button"
                onClick={() =>
                  openPlaceholder(
                    'Contact details to be confirmed',
                    'Phone and email details can be added here once the store owner shares their preferred contact information.',
                  )
                }
                className="flex w-full items-center gap-4 text-left transition-colors hover:text-blush"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20">
                  <Phone size={16} strokeWidth={1.4} />
                </span>
                <span className="text-sm text-ivory/70">{store.contactPlaceholder}</span>
              </button>

              <button
                type="button"
                onClick={openMapPlaceholder}
                className="flex w-full items-center gap-4 text-left transition-colors hover:text-blush"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20">
                  <MapPin size={16} strokeWidth={1.4} />
                </span>
                <span className="text-sm text-ivory/70">Exact street address to be confirmed</span>
              </button>
            </div>
          </Reveal>

          <Reveal delay={3}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() =>
                  openPlaceholder(
                    'WhatsApp link to be confirmed',
                    'This is a placeholder for the WhatsApp enquiry button. Add the store’s preferred link here when it is available.',
                  )
                }
                className="btn !bg-blush !text-charcoal hover:!bg-ivory"
              >
                <MessageCircle size={16} strokeWidth={1.5} />
                WhatsApp Enquiry
                <ArrowUpRight size={14} strokeWidth={1.5} />
              </button>
              <button type="button" onClick={openMapPlaceholder} className="btn-light">
                View on Map
                <Navigation size={14} strokeWidth={1.5} />
              </button>
            </div>

            <p className="mt-6 max-w-md text-[11px] leading-6 text-ivory/65">
              Enquiry links, exact address and opening hours are intentionally left as placeholders
              until confirmed by the store owner.
            </p>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <div className="border border-white/15 p-2.5 sm:p-3">
            <MapPlaceholder onOpen={openMapPlaceholder} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
