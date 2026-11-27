import { Link } from 'react-router-dom'

export default function BrandMark({ light = false, onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="group inline-flex flex-col leading-none"
    >
      <span className="sr-only">Home</span>
      <span
        className={`font-display text-[1.75rem] tracking-[-0.025em] transition-colors duration-300 sm:text-[2rem] ${
          light ? 'text-ivory group-hover:text-blush' : 'text-charcoal group-hover:text-blush-deep'
        }`}
      >
        Fashion <span className="italic">Icon</span>
      </span>
      <span
        className={`mt-1.5 text-[8px] font-medium uppercase tracking-[0.42em] ${
          light ? 'text-ivory/65' : 'text-mauve'
        }`}
      >
        Boutique · Sanpada
      </span>
    </Link>
  )
}
