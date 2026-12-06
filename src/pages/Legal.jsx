import { Link } from 'react-router-dom'
import { PageHero, Section } from '@/components/sections/Section'
import { Reveal } from '@/components/motion/Reveal'
import { LEGAL_UPDATED, legalPage } from '@/data/legal'
import { useLanguage, useT } from '@/i18n/language'
import { Seo } from '@/seo/Seo'
import { meta } from '@/seo/meta'

/**
 * Plantilla compartida por las tres páginas legales (privacidad, cookies y
 * aviso legal). Recibe el `slug` y resuelve el contenido en el idioma activo
 * desde src/data/legal.js, así que añadir o cambiar un apartado es editar
 * datos, no maquetado.
 *
 * La medida de línea se acota con `max-w-[68ch]`: es texto largo, y a 1440px
 * una línea de borde a borde se vuelve incómoda de leer.
 */
export function LegalPage({ slug }) {
  const { lang } = useLanguage()
  const t = useT()
  const page = legalPage(slug, lang)
  const m = meta(slug, lang)

  return (
    <>
      {/*
        `noindex`: son páginas obligatorias pero sin valor de búsqueda. Se
        mantienen rastreables (`follow`) para que Google siga los enlaces del
        pie, pero fuera del índice para no diluir el sitio con texto legal.
      */}
      <Seo title={m.title} description={m.description} noindex />

      <PageHero eyebrow="Legal" title={page.title} description={page.intro} />

      <Section divider={false} className="pt-0 md:pt-0">
        <Reveal>
          <p className="font-label-caps text-label-sm text-outline/60">
            {t('Última actualización:', 'Last updated:')} {LEGAL_UPDATED[lang]}
          </p>
        </Reveal>

        <div className="mt-14 flex max-w-[68ch] flex-col gap-12">
          {page.blocks.map((block) => (
            <Reveal key={block.heading}>
              <section>
                <h2 className="font-headline-md text-xl tracking-tight text-on-surface md:text-2xl">
                  {block.heading}
                </h2>

                {block.paragraphs?.map((text) => (
                  <p
                    key={text.slice(0, 40)}
                    className="mt-4 font-body-md text-[1rem] leading-relaxed text-outline text-pretty"
                  >
                    {text}
                  </p>
                ))}

                {block.table && (
                  // Las tablas anchas hacen scroll en su propia caja para que
                  // la página nunca se desplace en horizontal en móvil.
                  <div className="mt-7 overflow-x-auto">
                    <table className="w-full min-w-[34rem] border-collapse text-left">
                      <thead>
                        <tr>
                          {block.table.head.map((h) => (
                            <th
                              key={h}
                              scope="col"
                              className="border-b border-surface-variant pb-3 font-label-caps text-label-caps uppercase tracking-[0.14em] text-on-surface-variant"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.table.rows.map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell, i) => (
                              <td
                                key={i}
                                className="border-b border-white/6 py-4 pr-6 align-top font-body-md text-[0.92rem] leading-relaxed text-outline last:pr-0"
                              >
                                {i === 0 ? (
                                  <code className="font-label-caps text-[0.85rem] text-accent">
                                    {cell}
                                  </code>
                                ) : (
                                  cell
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 border-t border-white/6 pt-10">
            <Link
              to="/contacto"
              className="group inline-flex items-center gap-2 border-b border-accent/30 pb-1 font-label-caps text-label-caps uppercase text-accent transition-colors hover:border-accent"
            >
              {t('¿Dudas? Escríbenos', 'Questions? Get in touch')}
              <span
                aria-hidden="true"
                className="transition-transform duration-500 ease-luxe group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </div>
        </Reveal>
      </Section>
    </>
  )
}
