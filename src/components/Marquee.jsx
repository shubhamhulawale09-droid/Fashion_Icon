const items = [
  'Everyday Essentials',
  'Casual Chic',
  'Party Collection',
  'Modern Western Wear',
]

function Track() {
  return (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="px-6 font-display text-lg italic tracking-wide text-charcoal/70 sm:px-10 sm:text-xl">
            {item}
          </span>
          <span className="size-1 rotate-45 bg-blush-deep" />
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="group relative overflow-hidden border-b border-charcoal/8 bg-sand/70 py-5 sm:py-6">
      <p className="sr-only">Collections: {items.join(', ')}</p>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        <Track />
        <Track />
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-sand/70 to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-sand/70 to-transparent sm:w-24" />
    </div>
  )
}
