import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  action,
}) {
  const centered = align === 'center'

  return (
    <div
      className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${
        light ? 'text-ivory' : 'text-charcoal'
      }`}
    >
      <Reveal>
        <div className={`mb-5 flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
          <span className={`h-px w-8 ${light ? 'bg-blush' : 'bg-blush-deep'}`} />
          <p className={`eyebrow ${light ? '!text-blush' : ''}`}>{eyebrow}</p>
        </div>
      </Reveal>

      <Reveal delay={1}>
        <h2 className="display-title">{title}</h2>
      </Reveal>

      {description && (
        <Reveal delay={2}>
          <p
            className={`mt-5 max-w-2xl text-sm leading-7 sm:text-[15px] ${
              centered ? 'mx-auto' : ''
            } ${light ? 'text-ivory/65' : 'text-mauve'}`}
          >
            {description}
          </p>
        </Reveal>
      )}

      {action && (
        <Reveal delay={3}>
          <div className={`mt-7 ${centered ? 'flex justify-center' : ''}`}>{action}</div>
        </Reveal>
      )}
    </div>
  )
}
