import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { requiredStudies } from "@/content/portfolio-studies";
import { getPublishedProjects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Product case studies and software projects by Kamwanga Rahiim, including the SafeBoda teardown, DeniBook, SisterCare, and RentiHub.",
};

export default function ProjectsPage() {
  return <main id="main" className="page-shell projects-page">
    <PageHero index="01" label="Projects / Evidence and practice" title={<>Thinking made<br /><em>visible.</em></>} description="Product reasoning, team contribution, and working software—documented with honest boundaries around what was observed, proposed, and built." />

    <section className="study-intro section" data-reveal>
      <p className="eyebrow">Required portfolio studies</p>
      <div><h2 className="section-title">From evidence<br />to a decision.</h2><p>Each study follows Context, Action, Result. The complete original slides are embedded below so the reasoning can be inspected, not merely summarised.</p></div>
    </section>

    <section className="study-list" aria-label="Product management case studies">
      {requiredStudies.map((study, index) => <article className="study" id={study.id} key={study.id}>
        <header className="study__header section" data-reveal>
          <div><p className="eyebrow">{study.type} / {study.date}</p><h2>{study.title}</h2></div>
          <div><p>{study.summary}</p><dl><div><dt>My role</dt><dd>{study.role}</dd></div><div><dt>Evidence</dt><dd>{study.pages}-page slide deck</dd></div></dl></div>
        </header>
        <div className="car-grid section" aria-label={`${study.title} CAR summary`}>
          {[['Context', study.context], ['Action', study.action], ['Result', study.result]].map(([label, copy], itemIndex) => <section key={label} data-reveal><span>0{itemIndex + 1}</span><h3>{label}</h3><p>{copy}</p></section>)}
        </div>
        <aside className="study-boundary section" data-reveal><strong>Accuracy note</strong><p>{study.note}</p></aside>
        <section className="deck section" aria-labelledby={`${study.id}-deck-title`} data-reveal>
          <header><div><p className="eyebrow">Full presentation</p><h3 id={`${study.id}-deck-title`}>{study.title}</h3></div><div className="deck__actions"><a href={study.document} target="_blank" rel="noreferrer">Open slides</a><a href={study.document} download>Download PDF</a>{study.prototype && <a href={study.prototype} target="_blank" rel="noreferrer">View prototype</a>}</div></header>
          <iframe src={`${study.document}#view=FitH&toolbar=1`} title={`${study.title} complete slide deck`} loading={index === 0 ? "eager" : "lazy"} />
          <p className="deck__fallback">If the embedded viewer is unavailable on your device, use “Open slides” or “Download PDF.”</p>
        </section>
      </article>)}
    </section>

    <section className="software-projects section">
      <div className="section-head" data-reveal><div><p className="eyebrow">Software projects</p><h2 className="section-title">Products I continue<br />to shape.</h2></div></div>
      <div className="case-grid">{getPublishedProjects().map((project) => <Link href={`/work/${project.slug}`} className="case-card" key={project.slug} data-reveal><div className="case-card__image"><Image src={project.cover} alt={`${project.title} project preview`} fill sizes="(max-width:760px) 100vw,50vw" /></div><p className="eyebrow">{project.disciplines.join(" / ")}</p><h2>{project.title}</h2><p>{project.summary}</p><b>Read the case study</b></Link>)}</div>
    </section>
  </main>;
}
