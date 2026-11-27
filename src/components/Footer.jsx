import { ArrowUpRight, Instagram, MapPin, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { navigation, store } from '../data/content'
import { useUI } from './UIContext'
import BrandMark from './BrandMark'

export default function Footer() {
  const { openPlaceholder } = useUI()
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink text-ivory/65">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-40 size-96 rounded-full border border-blush/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-24 size-72 rounded-full border border-blush/10"
      />

      <div className="shell relative py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <BrandMark light />
            <p className="mt-7 max-w-xs text-sm leading-7">
              A contemporary fashion point of view for women's western wear — imagined for
              Fashion Icon in Sanpada.
            </p>
            <p className="mt-6 font-display text-2xl italic text-blush/85">
              Style that feels like you.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="eyebrow !text-ivory/65">Explore</h3>
            <ul className="mt-6 space-y-3.5 text-sm">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="inline-block transition-colors duration-300 hover:text-blush"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="eyebrow !text-ivory/65">Visit</h3>
            <div className="mt-6 flex gap-3 text-sm leading-7">
              <MapPin size={16} strokeWidth={1.4} className="mt-1 shrink-0 text-blush" />
              <address className="not-italic">
                {store.name}
                <br />
                {store.area}
                <br />
                {store.city}
              </address>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="eyebrow !text-ivory/65">Connect</h3>
            <ul className="mt-6 space-y-3.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    openPlaceholder('Contact details to be confirmed', 'Email and phone details can be added here once the store owner shares their preferred contact information.')
                  }
                  className="inline-flex items-center gap-2 text-left transition-colors hover:text-blush"
                >
                  Contact: {store.contactPlaceholder}
                  <ArrowUpRight size={13} strokeWidth={1.4} />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    openPlaceholder('Instagram handle to be confirmed', 'A link to the store’s Instagram profile can be placed here once the handle is confirmed.')
                  }
                  className="inline-flex items-center gap-2 text-left transition-colors hover:text-blush"
                >
                  <Instagram size={15} strokeWidth={1.4} />
                  {store.instagramPlaceholder}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    openPlaceholder('WhatsApp link to be confirmed', 'This WhatsApp enquiry button is a placeholder. Replace it with the store’s preferred link when available.')
                  }
                  className="inline-flex items-center gap-2 text-left transition-colors hover:text-blush"
                >
                  <MessageCircle size={15} strokeWidth={1.4} />
                  {store.whatsappPlaceholder}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-7 text-[10px] uppercase tracking-[0.18em] text-ivory/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Fashion Icon · Concept preview</p>
          <p>Unofficial demo — not the store’s official website</p>
        </div>
      </div>
    </footer>
  )
}
