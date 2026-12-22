import SiteHeader from './components/SiteHeader';
import BackToTop from './components/BackToTop';
import { CvLink, CvProvider } from './components/CvModal';
import {
  areas, courses, education, experience, person, personJsonLd, profile, skills, socials, softSkills, stats, valueProps,
} from './data/cv';

function SectionHead({ eyebrow, id, children }) {
  return (
    <div className="flex max-w-[45rem] flex-col gap-2.5">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="text-4xl font-bold tracking-tight md:text-[40px] md:leading-[1.1] print:text-xl">{children}</h2>
    </div>
  );
}

function Icon({ d, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const ICON_DOWNLOAD = 'M12 4v11M7 10l5 5 5-5M5 20h14';
const ICON_ARROW = 'M5 12h14M13 6l6 6-6 6';
const ICON_MAIL = 'M3 6h18v12H3zM3 7l9 6 9-6';
const ICON_PHONE = 'M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2';

export default function Home() {
  const year = new Date().getFullYear();
  const [years, health] = stats;

  return (
    <CvProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <a href="#inicio" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-on-brand">
        Saltar al contenido
      </a>

      <SiteHeader />

      <main id="inicio">
        {/* PORTADA: propuesta de valor + ficha rápida */}
        <section className="container-page flex flex-wrap items-stretch gap-12 py-14 md:py-20 print:gap-3 print:py-0">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col justify-center gap-6 print:gap-2">
            <p className="eyebrow">{person.kicker}</p>
            <h1 className="text-[40px] leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-[60px] lg:leading-[1.04] print:hidden">{person.pitch}</h1>
            <p className="hidden text-2xl font-bold print:block">{person.name}</p>
            <p className="max-w-[39rem] text-[19px] leading-relaxed text-muted print:text-base">{person.lead}</p>
            <div className="flex flex-wrap gap-3 pt-2 print:hidden">
              <a href="#contacto" className="btn btn-primary">
                Conversemos sobre tu equipo <Icon d={ICON_ARROW} />
              </a>
              <CvLink className="btn btn-outline">
                <Icon d={ICON_DOWNLOAD} /> Ver CV (PDF)
              </CvLink>
            </div>
            <p className="hidden font-semibold print:block">{person.email} · {person.phone} · {person.linkedinLabel}</p>
            <div className="hidden flex-col gap-1.5 print:flex">
              {profile.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </div>

          <aside aria-label="Ficha rápida" className="flex min-w-0 flex-[1_1_340px] flex-col gap-5 rounded-[20px] border border-ink-rule bg-panel p-8 text-ink-fg print:hidden">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-2xl bg-ink-fg font-display text-xl font-bold text-[#0a1220]">MH</span>
              <div>
                <p className="font-display text-xl leading-snug font-bold text-white">{person.name}</p>
                <p className="mt-1 text-sm text-ink-faint">{person.role}</p>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-x-5 gap-y-4 border-t border-ink-rule pt-5">
              <div>
                <dt className="text-[13px] text-ink-faint">Experiencia</dt>
                <dd className="mt-1 font-display text-3xl font-bold text-white">{years.value} años</dd>
              </div>
              <div>
                <dt className="text-[13px] text-ink-faint">Sector salud</dt>
                <dd className="mt-1 font-display text-3xl font-bold text-white">{health.value} años</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[13px] text-ink-faint">Hoy</dt>
                <dd className="mt-1 text-[15px]">{person.workplace}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[13px] text-ink-faint">Especialidad</dt>
                <dd className="mt-1 text-[15px]">{person.focus}</dd>
              </div>
            </dl>
            <div className="flex flex-col gap-1 border-t border-ink-rule pt-4 text-[15px]">
              <a href={`mailto:${person.email}`} className="flex min-h-11 items-center gap-2.5 text-ink-accent no-underline [overflow-wrap:anywhere] hover:text-white">
                <Icon d={ICON_MAIL} /> {person.email}
              </a>
              <a href={`tel:${person.phone.replace(/\s/g, '')}`} className="flex min-h-11 items-center gap-2.5 text-ink-accent no-underline hover:text-white">
                <Icon d={ICON_PHONE} /> {person.phone}
              </a>
            </div>
          </aside>
        </section>

        {/* QUÉ APORTO */}
        <section id="aporte" aria-labelledby="t-aporte" className="border-y border-line bg-surface print:border-0">
          <div className="container-page flex flex-col gap-9 py-18 md:py-20 print:gap-3 print:py-2">
            <SectionHead eyebrow="Qué aporto a tu equipo" id="t-aporte">
              Del requerimiento al sistema en producción, y su mantención después.
            </SectionHead>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-5 print:gap-2">
              {valueProps.map((v) => (
                <article key={v.title} className="flex flex-col gap-3.5 rounded-2xl border border-line bg-bg p-7 print:p-3">
                  <span aria-hidden="true" className="grid size-11 place-items-center rounded-[10px] bg-brand-soft text-on-brand-soft print:hidden">
                    <Icon d={v.icon} size={22} />
                  </span>
                  <h3 className="text-[22px] font-bold print:text-base">{v.title}</h3>
                  <ul className="flex flex-col gap-2.5 text-[15px] text-fg-2">
                    {v.points.map((p) => (
                      <li key={p} className="flex gap-2.5"><span aria-hidden="true" className="text-brand">✓</span>{p}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TRAYECTORIA */}
        <section id="trayectoria" aria-labelledby="t-tray" className="container-page flex flex-col gap-8 py-18 md:py-20 print:gap-3 print:py-2">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead eyebrow="Trayectoria" id="t-tray">Experiencia profesional</SectionHead>
            <CvLink className="inline-flex min-h-11 items-center font-semibold print:hidden">Ver el detalle completo en el CV →</CvLink>
          </div>
          <ol className="flex flex-col gap-4 print:gap-2">
            {experience.map((job) => (
              <li key={job.when} className={`card flex flex-wrap gap-x-10 gap-y-4 px-8 py-7 print:p-3 ${job.current ? 'border-brand-line' : ''}`}>
                <div className="flex flex-[1_1_260px] flex-col items-start gap-2">
                  {job.current && <span className="rounded-full bg-ok-soft px-2.5 py-1 text-[13px] font-semibold text-ok">Cargo actual</span>}
                  <p className="font-mono text-[13px] text-subtle">{job.when}{job.duration ? ` · ${job.duration}` : ''}</p>
                  <h3 className="text-2xl font-bold print:text-base">{job.role}</h3>
                  <p className="text-[15px] text-muted">{job.org}</p>
                </div>
                <div className="min-w-0 flex-[2_1_480px]">
                  {/* En pantalla, lo destacado y el resto plegado; al imprimir, todas las funciones. */}
                  <ul className="flex list-disc flex-col gap-2 pl-5 text-[15px] text-fg-2 marker:text-subtle print:hidden">
                    {job.highlights.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                  {job.tasks.length > job.highlights.length && (
                    <details className="group mt-3 print:hidden">
                      <summary className="inline-flex min-h-11 cursor-pointer items-center text-[15px] font-semibold text-brand">
                        Ver las {job.tasks.length} funciones del cargo
                      </summary>
                      <ul className="mt-1 list-disc columns-[2_280px] gap-x-8 pl-5 text-[15px] text-fg-2 marker:text-subtle">
                        {job.tasks.map((t) => <li key={t} className="mb-2 break-inside-avoid">{t}</li>)}
                      </ul>
                    </details>
                  )}
                  <ul className="hidden list-disc pl-5 text-fg-2 print:block">
                    {job.tasks.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-3.5 pt-3 print:hidden">
            <h3 className="text-[15px] font-semibold">Áreas en las que he construido soluciones</h3>
            <ul className="flex flex-wrap gap-2.5">
              {areas.map((a) => <li key={a.title} className="tag" title={a.text}>{a.title}</li>)}
            </ul>
          </div>
        </section>

        {/* STACK */}
        <section id="stack" aria-labelledby="t-stack" className="border-y border-line bg-surface print:border-0">
          <div className="container-page flex flex-col gap-8 py-18 md:py-20 print:gap-3 print:py-2">
            <SectionHead eyebrow="Stack" id="t-stack">Tecnologías con las que trabajo</SectionHead>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-x-8 gap-y-7 print:grid-cols-2 print:gap-y-3">
              {skills.map((g) => (
                <div key={g.title} className="flex flex-col gap-3">
                  <h3 className="font-sans text-[15px] font-semibold text-subtle">{g.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((t) => <li key={t} className="tag">{t}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3 border-t border-line pt-7 print:pt-2">
              <h3 className="font-sans text-[15px] font-semibold text-subtle">Cómo trabajo</h3>
              <p className="max-w-[56rem] text-[17px] leading-[1.7] text-fg-2 print:text-sm">{softSkills.join(' · ')}</p>
            </div>
          </div>
        </section>

        {/* FORMACIÓN */}
        <section id="formacion" aria-labelledby="t-form" className="container-page flex flex-wrap gap-8 py-18 md:py-20 print:gap-3 print:py-2">
          <div className="flex flex-[1_1_340px] flex-col gap-4">
            <p className="eyebrow">Formación</p>
            <h2 id="t-form" className="sr-only">Formación académica</h2>
            <div className="card flex flex-col gap-2 p-7 print:p-3">
              <p className="font-mono text-[13px] text-subtle">{education.when}</p>
              <h3 className="text-2xl font-bold print:text-base">{education.degree}</h3>
              <p className="text-[15px] text-muted">{education.school}</p>
            </div>
            <p className="text-[15px] text-muted">Referencias laborales disponibles a solicitud.</p>
          </div>
          <div className="flex flex-[2_1_520px] flex-col gap-4">
            <p className="eyebrow">Especialización reciente</p>
            <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-3">
              {courses.map((c) => (
                <li key={c.name} className="card flex flex-col gap-1.5 p-5 print:p-2">
                  <span className="font-mono text-[13px] text-brand">{c.year}</span>
                  <strong className="font-semibold">{c.name}</strong>
                  <span className="text-sm text-subtle">{c.org}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      {/* CONTACTO */}
      <section id="contacto" aria-labelledby="t-contacto" className="border-t border-ink-rule bg-ink text-ink-fg print:hidden">
        <div className="container-page flex flex-col gap-10 pt-22 pb-10">
          <div className="flex flex-wrap items-end justify-between gap-10">
            <div className="flex flex-[999_1_520px] flex-col gap-4">
              <p className="eyebrow text-ink-accent!">Contacto</p>
              <h2 id="t-contacto" className="text-4xl leading-[1.05] font-bold tracking-tight text-white md:text-[52px]">
                ¿Necesitas a alguien que sostenga y haga crecer tus sistemas?
              </h2>
              <p className="max-w-[37rem] text-lg text-ink-muted">Escríbeme y conversemos sobre el cargo, el equipo y los desafíos técnicos.</p>
            </div>
            <div className="flex flex-[1_1_320px] flex-col gap-3">
              <a href={`mailto:${person.email}?subject=Contacto%20desde%20tu%20sitio`} className="btn btn-light">Escribir un correo</a>
              <CvLink className="btn btn-ink">Ver CV (PDF)</CvLink>
            </div>
          </div>
          <ul className="flex flex-wrap gap-x-8 gap-y-1 border-t border-ink-rule pt-6">
            <li><a className="inline-flex min-h-11 items-center text-ink-accent hover:text-white" href={`mailto:${person.email}`}>{person.email}</a></li>
            <li><a className="inline-flex min-h-11 items-center text-ink-accent hover:text-white" href={`tel:${person.phone.replace(/\s/g, '')}`}>{person.phone}</a></li>
            {socials.map((s) => (
              <li key={s.label}>
                <a className="inline-flex min-h-11 items-center text-ink-accent hover:text-white" href={s.href} rel="noopener me" target="_blank">{s.label}</a>
              </li>
            ))}
          </ul>
          <footer className="flex flex-wrap justify-between gap-2 text-sm text-ink-faint">
            <p>© {year} {person.name}</p>
            <p>Referencias laborales disponibles a solicitud.</p>
          </footer>
        </div>
      </section>

      <BackToTop />
    </CvProvider>
  );
}
