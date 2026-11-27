import { useState } from 'react'
import { Info, X } from 'lucide-react'

export default function ConceptNotice() {
  const [visible, setVisible] = useState(true)
  if (!visible) return null

  return (
    <aside
      aria-label="Concept notice"
      className="fixed bottom-3 left-3 right-3 z-[80] flex items-start gap-3 rounded-2xl border border-white/10 bg-charcoal/95 px-4 py-3.5 text-ivory shadow-[0_25px_60px_-25px_rgba(27,26,24,0.8)] backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-sm"
    >
      <Info size={15} strokeWidth={1.5} className="mt-0.5 shrink-0 text-blush" />
      <p className="text-[10px] leading-5 tracking-[0.06em] text-ivory/80 sm:text-[11px]">
        Unofficial concept preview — created to demonstrate a possible website design.
      </p>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss concept notice"
        className="-mr-1 -mt-1 grid size-7 shrink-0 place-items-center rounded-full text-ivory/65 transition-colors hover:bg-white/10 hover:text-ivory"
      >
        <X size={14} strokeWidth={1.5} />
      </button>
    </aside>
  )
}
