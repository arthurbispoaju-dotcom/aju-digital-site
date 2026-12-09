import { Container, SectionHeading } from './ui'

/**
 * Perguntas frequentes (usado na página inicial e nas páginas de serviço).
 * As mesmas perguntas viram dados estruturados FAQPage no build (scripts/prerender.js),
 * o que ajuda Google e assistentes de IA a citarem as respostas.
 */
export default function Faq({ items, id = 'faq-title', title = 'Perguntas frequentes', eyebrow = 'Dúvidas' }) {
  return (
    <section aria-labelledby={id} className="relative py-20 sm:py-28">
      <Container className="max-w-3xl">
        <SectionHeading id={id} eyebrow={eyebrow} title={title} align="center" />
        <div className="mt-12 space-y-3">
          {items.map(([q, a]) => (
            <details key={q} className="group rounded-2xl border border-white/[0.08] bg-white/[0.02] open:border-orange/40 open:bg-orange/[0.04]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium text-white [&::-webkit-details-marker]:hidden">
                <h3 className="text-base">{q}</h3>
                <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/15 text-orange-glow transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  )
}
