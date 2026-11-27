import { ArrowUpRight, Diamond, MapPin, X } from 'lucide-react'
import DialogBase from './DialogBase'

export default function PlaceholderDialog({ data, onClose }) {
  const open = Boolean(data)

  const copyAddress = async () => {
    const address = 'Fashion Icon, Sanpada, Sector 17, Navi Mumbai, Maharashtra'
    try {
      await navigator.clipboard.writeText(address)
    } catch {
      /* Clipboard access can be unavailable in preview environments. */
    }
  }

  return (
    <DialogBase
      open={open}
      onClose={onClose}
      labelId="placeholder-dialog-title"
      panelClassName="max-w-lg rounded-[26px] border border-charcoal/10 bg-ivory p-7 shadow-[0_40px_100px_-40px_rgba(27,26,24,0.6)] sm:p-10"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close dialog"
        className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-mauve transition-colors hover:bg-sand hover:text-charcoal"
      >
        <X size={17} strokeWidth={1.5} />
      </button>

      <span className="mb-7 inline-flex size-11 items-center justify-center rounded-full border border-blush bg-blush/20 text-charcoal">
        <Diamond size={17} strokeWidth={1.3} />
      </span>

      <p className="eyebrow mb-3">Concept preview</p>
      <h2 id="placeholder-dialog-title" className="text-4xl leading-tight sm:text-[2.6rem]">
        {data?.title || 'Details coming soon'}
      </h2>
      <p className="mt-4 max-w-md text-sm leading-7 text-mauve">{data?.description}</p>

      <div className="mt-8 flex flex-col gap-3 border-t border-charcoal/10 pt-6 sm:flex-row sm:items-center">
        <button type="button" onClick={copyAddress} className="btn-outline !px-6 !py-3">
          <MapPin size={14} strokeWidth={1.5} />
          Copy store area
        </button>
        <button
          type="button"
          onClick={onClose}
          className="link-line px-2 py-2"
        >
          Continue exploring
          <ArrowUpRight size={14} strokeWidth={1.5} />
        </button>
      </div>
    </DialogBase>
  )
}
