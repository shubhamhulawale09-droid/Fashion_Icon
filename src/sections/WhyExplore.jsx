import { MessageCircle, Shirt, Sparkles } from 'lucide-react'
import { features } from '../data/content'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const icons = {
  sparkles: Sparkles,
  shirt: Shirt,
  message: MessageCircle,
}

export default function WhyExplore() {
  return (
    <section id="experience" className="section-pad relative overflow-hidden bg-sand/60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10rem] top-[-10rem] size-[32rem] rounded-full bg-blush/20 blur-3xl"
      />

      <div className="shell relative">
        <SectionHeading
          eyebrow="05 / The Experience"
          title={<>Why explore <span className="italic text-blush-deep">Fashion Icon?</span></>}
          description="A few ideas for how this boutique experience could feel — presented as design concepts rather than confirmed services."
          align="center"
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3 lg:gap-7">
          {features.map((feature, index) => {
            const Icon = icons[feature.icon]
            return (
              <Reveal key={feature.title} delay={index + 1}>
                <article className="group relative h-full overflow-hidden border border-charcoal/8 bg-ivory/80 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-blush-deep/50 hover:shadow-[0_30px_60px_-40px_rgba(43,41,38,0.5)] sm:p-10">
                  <span className="absolute right-7 top-8 font-display text-5xl text-charcoal/5 transition-colors duration-500 group-hover:text-blush/40">
                    {feature.number}
                  </span>

                  <span className="relative grid size-14 place-items-center rounded-full border border-blush-deep/40 bg-blush/15 text-charcoal transition-all duration-500 group-hover:bg-blush group-hover:rotate-6">
                    <Icon size={21} strokeWidth={1.2} />
                  </span>

                  <h3 className="relative mt-8 text-[1.9rem] leading-tight sm:text-[2.15rem]">
                    {feature.title}
                  </h3>
                  <div className="relative mt-5 h-px w-10 bg-blush-deep transition-all duration-500 group-hover:w-20" />
                  <p className="relative mt-5 text-[13px] leading-7 text-mauve sm:text-sm">
                    {feature.text}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-9 text-center">
          <p className="text-[10px] uppercase tracking-[0.24em] text-mauve">
            Concept ideas only — please confirm any services with the store
          </p>
        </Reveal>
      </div>
    </section>
  )
}
