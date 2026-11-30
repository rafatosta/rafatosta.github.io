import { ArrowUpRight, Globe, Download, Code2 } from "lucide-react";

import { useI18n } from "../i18n/useI18n";
import type { TranslationKey } from "../i18n/translations";

const projects = [
  {
    name: "ZapZap", category: "zapzap.category" as TranslationKey, platform: "Linux · Windows", status: "projects.available" as TranslationKey,
    description: "zapzap.description" as TranslationKey,
    technologies: ["Python", "PyQt6", "QtWebEngine"],
    image: "https://raw.githubusercontent.com/rafatosta/zapzap/7.4.2/share/screenshots/zapzap-main-chat.png",
    iconOnly: false, site: "https://rtosta.com/zapzap/", flathub: "https://flathub.org/apps/com.rtosta.zapzap",
    github: "https://github.com/rafatosta/zapzap", download: "https://github.com/rafatosta/zapzap/releases",
  },
  {
    name: "GTasks", category: "gtasks.category" as TranslationKey, platform: "Linux · GNOME", status: "projects.available" as TranslationKey,
    description: "gtasks.description" as TranslationKey,
    technologies: ["Python", "GTK4", "Libadwaita"],
    image: "https://raw.githubusercontent.com/rafatosta/gtasks/e7c5ab49619a71b377aa87a0e63919590e89850c/data/screenshots/tasks-pt_BR.png",
    iconOnly: false, site: null, flathub: "https://flathub.org/apps/io.github.rafatosta.gtasks",
    github: "https://github.com/rafatosta/gtasks", download: null,
  },
  {
    name: "DriveSync", category: "drivesync.category" as TranslationKey, platform: "Linux · GNOME", status: "projects.development" as TranslationKey,
    description: "drivesync.description" as TranslationKey,
    technologies: ["Rust", "GTK4", "Libadwaita"],
    image: "https://raw.githubusercontent.com/rafatosta/drivesync/5205b3eb325edbc452a41c912420c1709d70d765/data/icons/hicolor/scalable/apps/com.rtosta.DriveSync.svg",
    iconOnly: true, site: null, flathub: null,
    github: "https://github.com/rafatosta/drivesync", download: "https://github.com/rafatosta/drivesync/actions/workflows/production-flatpak.yml",
  },
];

export default function Projects() {
  const { t, locale } = useI18n();
  return (
    <section id="projetos" className="border-t py-16 md:py-24">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
        <div><p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">{t("projects.openSource")}</p><h2 className="text-4xl font-normal tracking-tight md:text-5xl">{t("nav.projects")}</h2></div>
        <a href="https://github.com/rafatosta?tab=repositories" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white">{t("projects.all")} <ArrowUpRight size={16} /></a>
      </div>
      <div className="divide-y divide-white/15">
        {projects.map((project, index) => (
          <article id={`projeto-${project.name.toLowerCase()}`} key={project.name} className="grid items-center gap-8 py-10 first:pt-0 md:grid-cols-2 md:gap-12 md:py-14">
            <div className="relative flex aspect-[16/11] items-center justify-center overflow-hidden rounded-sm border border-white/10 bg-neutral-900 p-4 md:p-6">
              <img src={project.name === "GTasks" && locale === "en" ? project.image.replace("pt_BR", "en_US") : project.image} alt={t(project.iconOnly ? "projects.icon" : "projects.screenshot", { name: project.name })} loading="lazy" decoding="async" className={project.iconOnly ? "h-1/2 w-1/2 object-contain" : "h-full w-full object-contain"} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-wider text-muted-foreground"><span>{String(index + 1).padStart(2, "0")}</span><span>{t(project.category)}</span><span className="border border-white/20 px-2 py-1 normal-case tracking-normal">{t(project.status)}</span></div>
              <h3 className="mt-4 text-4xl font-normal tracking-tight">{project.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{project.platform}</p>
              <p className="mt-5 max-w-xl leading-relaxed text-neutral-300">{t(project.description)}</p>
              <div className="mt-5 flex flex-wrap gap-2">{project.technologies.map(tech => <span key={tech} className="border border-white/15 px-2.5 py-1 text-xs text-neutral-300">{tech}</span>)}</div>
              <div className="mt-7 flex flex-wrap gap-3">
                {project.site && <a href={project.site} className="inline-flex items-center gap-2 border border-white/30 px-4 py-2.5 text-sm hover:bg-white/10"><Globe size={16} /> {t("projects.website")} <ArrowUpRight size={14} /></a>}
                {project.flathub && <a href={project.flathub} className="inline-flex items-center gap-2 bg-white px-4 py-2.5 text-sm text-black hover:bg-neutral-200"><Download size={16} /> Flathub</a>}
                {project.download && <a href={project.download} className="inline-flex items-center gap-2 border border-white/30 px-4 py-2.5 text-sm hover:bg-white/10"><Download size={16} /> {t(project.iconOnly ? "projects.experimental" : "projects.downloads")}</a>}
                <a href={project.github} className="inline-flex items-center gap-2 border border-white/30 px-4 py-2.5 text-sm hover:bg-white/10"><Code2 size={16} /> GitHub <ArrowUpRight size={14} /></a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
