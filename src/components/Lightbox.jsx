import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import DialogBase from './DialogBase'
import SmartImage from './SmartImage'

export default function Lightbox({ data, onClose, onIndexChange }) {
  const open = Boolean(data)
  const items = data?.items || []
  const index = data?.index || 0
  const item = items[index]
  const count = items.length

  const move = (direction) => {
    if (!count) return
    onIndexChange((index + direction + count) % count)
  }

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'ArrowLeft') move(-1)
      if (event.key === 'ArrowRight') move(1)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, index, count])

  return (
    <DialogBase
      open={open}
      onClose={onClose}
      labelId="lightbox-title"
      panelClassName="max-w-5xl"
    >
      <div className="overflow-hidden rounded-[22px] bg-ink shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 text-ivory/70 sm:px-7">
          <p id="lightbox-title" className="eyebrow !text-ivory/70">
            Fashion inspiration · {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="grid size-9 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-ink"
          >
            <X size={17} strokeWidth={1.5} />
          </button>
        </div>

        <div className="relative h-[52vh] max-h-[620px] min-h-[300px] bg-[#201e1c] sm:h-[62vh]">
          {item && (
            <SmartImage
              key={item.image}
              src={item.image}
              alt={item.alt || item.label}
              className="h-full w-full"
              imgClassName="h-full w-full object-contain"
              loading="eager"
            />
          )}

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 text-charcoal transition-all hover:bg-ivory hover:scale-105 sm:left-5"
              >
                <ChevronLeft size={20} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 text-charcoal transition-all hover:bg-ivory hover:scale-105 sm:right-5"
              >
                <ChevronRight size={20} strokeWidth={1.5} />
              </button>
            </>
          )}
        </div>

        <div className="flex items-center justify-between px-5 py-5 text-ivory sm:px-7">
          <p className="font-display text-2xl italic">{item?.label || 'Fashion inspiration'}</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/65">
            Illustrative image
          </p>
        </div>
      </div>
    </DialogBase>
  )
}
