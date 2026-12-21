import SiteHeader from './components/SiteHeader';
import BackToTop from './components/BackToTop';
import { CvLink, CvProvider } from './components/CvModal';
import {
  areas, courses, education, experience, facts, person, personJsonLd, profile, skills, socials, softSkills, stats,
} from './data/cv';

function SectionTitle({ num, id, children, intro }) {
  return (
    <>
      <p className="section-num mb-2">{num}</p>
      <h2 id={id} className="text-3xl font-bold">{children}</h2>
      {intro && <p className="mt-2 text-muted">{intro}</p>}
    </>
  );
}

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <CvProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <a href="#inicio" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-on-brand">
        Saltar al contenido
      </a>

      <SiteHeader />

      <main id="inicio">
        {/* PORTADA */}
        <section className="container-page flex flex-wrap items-end gap-14 py-16 md:py-24 print:gap-4 print:py-0">
          <div className="min-w-0 flex-[999_1_560px]">
            <p className="label mb-6 text-brand!">{person.kicker}</p>
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-[80px] lg:leading-[0.98]">{person.name}</h1>
            <p className="mt-8 max-w-[40rem] text-xl leading-relaxed text-muted">{person.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3 print:hidden">
              <a href="#contacto" className="btn btn-primary">Contactar</a>
              <a href="#experiencia" className="btn btn-outline">Ver experiencia</a>
              <CvLink className="btn btn-ghost">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6" /><path d="M12 12v6" /><path d="m9 15 3 3 3-3" />
                </svg>
                Ver CV (PDF)
              </CvLink>
            </div>
            <p className="mt-4 hidden font-semibold print:block">{person.email} · {person.phone} · {person.linkedinLabel}</p>
          </div>
          <aside aria-label="Ficha" className="min-w-0 flex-[1_1_340px] rounded-2xl border border-line bg-surface p-7 print:border-0 print:p-0">
            <p className="label mb-4 print:hidden">Ficha</p>
            <dl className="grid grid-cols-[110px_minmax(0,1fr)] gap-x-4 gap-y-3.5 text-[15px]">
              {facts.map((f) => (
                <div key={f.label} className="contents">
                  <dt className="text-subtle">{f.label}</dt>
                  <dd className="font-medium">{f.value}</dd>
                </div>
              ))}
              <div className="contents print:hidden">
                <dt className="text-subtle">Email</dt>
                <dd className="font-medium [overflow-wrap:anywhere]"><a href={`mailto:${person.email}`}>{person.email}</a></dd>
              </div>
            </dl>
          </aside>
        </section>

        {/* CIFRAS */}
        <div className="border-y border-line bg-surface print:hidden">
          <div className="container-page grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
            {stats.map((s) => (
              <div key={s.label} className="py-8 pr-6">
                <p className="font-display text-[56px] leading-none font-bold text-brand">{s.value}</p>
                <p className="mt-2 text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* PERFIL */}
        <section id="perfil" aria-labelledby="t-perfil" className="container-page flex flex-wrap gap-x-14 gap-y-8 py-20 md:py-24">
          <div className="flex-[1_1_240px]"><SectionTitle num="01" id="t-perfil">Perfil profesional</SectionTitle></div>
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-4 text-lg text-fg-2 print:text-base">
            {profile.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
        </section>

        {/* EXPERIENCIA */}
        <section id="experiencia" aria-labelledby="t-exp" className="border-y border-line bg-surface">
          <div className="container-page py-20 md:py-24">
            <SectionTitle num="02" id="t-exp">Experiencia profesional</SectionTitle>
            <ol className="mt-12 print:mt-4">
              {experience.map((job) => (
                <li key={job.when} className="flex flex-wrap gap-x-14 gap-y-4 border-t border-line py-10 last:pb-0 print:py-4">
                  <div className="flex-[1_1_240px]">
                    <p className={`inline-block rounded-md px-2.5 py-1 font-mono text-[13px] ${job.current ? 'bg-brand-soft text-on-brand-soft' : 'bg-chip text-muted'}`}>{job.when}</p>
                    <p className="mt-3 text-[15px] text-muted">{job.org}</p>
                  </div>
                  <div className="min-w-0 flex-[999_1_560px]">
                    <h3 className="mb-5 text-2xl font-bold print:mb-2 print:text-lg">{job.role}</h3>
                    <ul className="list-disc columns-[2_300px] gap-x-10 pl-[18px] text-[15px] text-fg-2 marker:text-subtle">
                      {job.tasks.map((t) => <li key={t} className="mb-2.5 break-inside-avoid">{t}</li>)}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ÁREAS DE EXPERIENCIA */}
        <section id="areas" aria-labelledby="t-areas" className="container-page py-20 md:py-24 print:hidden">
          <SectionTitle num="03" id="t-areas" intro="Tipos de sistemas en los que he trabajado.">Áreas de experiencia</SectionTitle>
          <div className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-4">
            {areas.map((a) => (
              <article key={a.title} className="flex flex-col gap-2.5 rounded-2xl border border-line bg-surface p-6">
                <span aria-hidden="true" className="grid size-11 place-items-center rounded-[10px] bg-brand-soft text-on-brand-soft">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={a.icon} /></svg>
                </span>
                <h3 className="mt-1.5 text-[19px] font-bold">{a.title}</h3>
                <p className="text-[15px] text-muted">{a.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* COMPETENCIAS */}
        <section id="competencias" aria-labelledby="t-comp" className="border-y border-line bg-surface">
          <div className="container-page py-20 md:py-24">
            <SectionTitle num="04" id="t-comp" intro="Tecnologías y conocimientos con los que trabajo.">Competencias técnicas</SectionTitle>
            <div className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(min(100%,260px),1fr))] gap-x-8 gap-y-10 print:mt-4 print:grid-cols-2 print:gap-y-4">
              {skills.map((g) => (
                <div key={g.title}>
                  <h3 className="label mb-3.5 font-mono! font-medium">{g.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((t) => <li key={t} className="tag">{t}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <h3 className="label mt-14 mb-4 font-mono! font-medium print:mt-6">Competencias profesionales</h3>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,260px),1fr))] gap-x-8 gap-y-3 print:grid-cols-2">
              {softSkills.map((s) => (
                <li key={s} className="flex items-baseline gap-2.5"><span aria-hidden="true" className="text-brand">→</span>{s}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* FORMACIÓN */}
        <section id="formacion" aria-labelledby="t-form" className="container-page flex flex-wrap gap-x-14 gap-y-8 py-20 md:py-24">
          <div className="flex-[1_1_240px]"><SectionTitle num="05" id="t-form">Formación académica</SectionTitle></div>
          <div className="min-w-0 flex-[999_1_560px]">
            <div className="print-panel rounded-2xl border border-panel-line bg-panel px-8 py-7 text-ink-fg">
              <p className="font-mono text-[13px] text-ink-accent">{education.when}</p>
              <p className="mt-2 mb-1 font-display text-[26px] font-bold">{education.degree}</p>
              <p className="text-ink-muted">{education.school}</p>
            </div>
            <h3 className="label mt-10 mb-2 font-mono! font-medium">Cursos y perfeccionamiento</h3>
            <ul>
              {courses.map((c) => (
                <li key={c.name} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-line py-4.5">
                  <span className="flex-[0_0_56px] font-mono text-sm text-brand">{c.year}</span>
                  <span className="min-w-0 flex-[999_1_320px]">
                    <strong className="block font-semibold">{c.name}</strong>
                    <span className="text-[15px] text-muted">{c.org}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] text-muted">Referencias laborales disponibles a solicitud.</p>
          </div>
        </section>
      </main>

      {/* CONTACTO */}
      <section id="contacto" aria-labelledby="t-contacto" className="border-t border-ink-rule bg-ink text-ink-fg print:hidden">
        <div className="container-page pt-24 pb-12">
          <p className="mb-2 font-mono text-[13px] text-ink-accent">06</p>
          <h2 id="t-contacto" className="text-5xl leading-none font-bold tracking-tight md:text-7xl">Conversemos</h2>
          <p className="mt-5 mb-8 max-w-[35rem] text-[19px] text-ink-muted">¿Tienes un proyecto, una oferta laboral o quieres colaborar? Escríbeme.</p>
          <a
            href={`mailto:${person.email}?subject=Contacto%20desde%20tu%20sitio`}
            className="inline-block font-display text-2xl font-medium text-ink-accent underline decoration-2 underline-offset-[6px] [overflow-wrap:anywhere] hover:text-ink-fg md:text-[32px]"
          >
            {person.email}
          </a>
          <ul className="mt-8 flex flex-wrap gap-3">
            {socials.map((s) => (
              <li key={s.label}><a className="btn btn-ink" href={s.href} rel="noopener me" target="_blank">{s.label}</a></li>
            ))}
          </ul>
          <footer className="mt-20 flex flex-wrap justify-between gap-3 border-t border-ink-rule pt-6 text-sm text-ink-faint">
            <p>© {year} {person.name}.</p>
          </footer>
        </div>
      </section>

      <BackToTop />
    </CvProvider>
  );
}
