import { COMPARISONS, SLIDES } from '../data/beforeAfter'
import { Container, Reveal, SectionHeading, SpotlightCard } from './ui'
import { IconArrowUpRight } from './icons'

/** Portfólio de antes e depois de slides de treinamento (NRs). */
export default function BeforeAfter() {
  return (
    <section id="antes-e-depois" aria-labelledby="antes-depois-title" className="relative py-20 sm:py-28">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange/40 to-transparent" />
      <Container>
        <SectionHeading
          id="antes-depois-title"
          eyebrow="Antes e depois"
          title="O mesmo conteúdo. Outro nível."
          intro="Slides de treinamento de NR redesenhados com a identidade visual de cada empresa de segurança do trabalho. O conteúdo técnico é o mesmo; muda a forma de ensinar."
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COMPARISONS.map((c, i) => (
            <Reveal as="li" key={c.id} delay={(i % 3) * 90}>
              <SpotlightCard tilt={false} className="flex h-full flex-col">
                <a
                  href={c.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden border-b border-white/[0.07] bg-black/30"
                >
                  <img
                    src={c.image}
                    alt={`Antes e depois de um slide de ${c.tag} (${c.title}): em cima o slide comum em tópicos, embaixo a versão redesenhada`}
                    width="1080"
                    height="1350"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <span className="sr-only">Ampliar imagem (abre em nova aba)</span>
                </a>
                <div className="flex flex-1 flex-col p-6">
                  <span className="w-fit rounded-full border border-orange/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-orange-glow">
                    {c.tag}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-white">{c.title}</h3>
                  <p className="mt-1 text-xs text-white/55">{c.company}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{c.summary}</p>
                  <a
                    href={c.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-white transition-colors hover:text-orange-glow"
                  >
                    Ver em tamanho real <IconArrowUpRight className="h-4 w-4" />
                    <span className="sr-only">(abre em nova aba)</span>
                  </a>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-16">
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white/50">Mais slides redesenhados</h3>
        </Reveal>
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {SLIDES.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i * 90}>
              <figure>
                <a
                  href={s.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-2xl border border-white/[0.08] transition hover:border-orange/50"
                >
                  <img
                    src={s.image}
                    alt={s.alt}
                    width="1600"
                    height="900"
                    loading="lazy"
                    decoding="async"
                    className="aspect-video w-full object-cover"
                  />
                  <span className="sr-only">Ampliar imagem (abre em nova aba)</span>
                </a>
                <figcaption className="mt-3 text-xs text-white/55">{s.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
