import { useRef } from "react";
import { ArrowUpRight, CodeXml, Download, Maximize2, Star, X } from "lucide-react";
import { useI18n } from "../i18n/useI18n";
import { projects, type Project, type Stats } from "../projects";

declare const __PROJECT_STATS__: Partial<Record<Project["id"], Stats>>;

function ProjectCard({ project }: { project: Project }) {
  const { t, locale } = useI18n();
  const dialog = useRef<HTMLDialogElement>(null);
  const { id, name, repo, stack, website, flathub } = project;
  const github = "https://github.com/" + repo;
  const screenshot = "/projects/" + id + (id === "zapzap" ? "" : locale === "en" ? "-en_US" : "-pt_BR") + ".webp";
  const { stars, installs, downloads, version } = __PROJECT_STATS__[id] ?? {};
  const format = new Intl.NumberFormat(locale);
  const count = installs ?? downloads;
  const countLabel = count !== undefined && (version
    ? t("projects.release", { count: format.format(count), version })
    : t("projects.installs", { count: format.format(count) }));

  return (
    <article id={`projeto-${id}`} className={`project ${id}`}>
      <div className="flex items-center gap-3">
        <img width="50" height="50" src={`/projects/${id}.svg`} alt="" />
        <h3>{name}</h3>
        {stars !== undefined && (
          <a href={github + "/stargazers"} className="stars ml-auto"
            aria-label={t("projects.stars", { count: format.format(stars) })}>
            <Star size={15} />{format.format(stars)}
          </a>
        )}
      </div>
      <p className="summary">{t(`${id}.description`)}</p>
      <button type="button" className="preview" aria-label={t("projects.expand", { name })}
        onClick={() => dialog.current?.showModal()}>
        <img src={screenshot} alt={t("projects.screenshot", { name })} loading="lazy" />
        <Maximize2 size={28} />
      </button>
      <dialog ref={dialog} aria-label={t("projects.screenshot", { name })}
        onClick={e => { if (e.currentTarget === e.target) dialog.current?.close(); }}>
        <button aria-label={t("projects.close")} type="button" onClick={() => dialog.current?.close()}><X /></button>
        <img src={screenshot} loading="lazy" alt={t("projects.screenshot", { name })} />
      </dialog>
      <div className="stack">{stack}</div>
      {countLabel && <div className="metric"><Download size={14} />{countLabel}</div>}
      <div className="actions">
        {website && <a href={website}>{t("projects.website")} <ArrowUpRight /></a>}
        {flathub && <a href={`https://flathub.org/apps/${flathub}`}>Flathub <ArrowUpRight /></a>}
        <a href={github} className="inline-flex"><CodeXml /> GitHub</a>
        {id !== "gtasks" && <a href={github + "/releases"} aria-label={t("projects.downloads") + " · " + name}
          title={t("projects.downloads")}><Download /></a>}
      </div>
    </article>
  );
}

export default function Projects() {
  const { t } = useI18n();
  return (
    <section id="projetos" className="wrap">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h2>{t("projects.title")}</h2>
        <a className="text-link" href="https://github.com/rafatosta?tab=repositories">
          {t("projects.all")} <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="cards">{projects.map(p => <ProjectCard key={p.id} project={p} />)}</div>
    </section>
  );
}
