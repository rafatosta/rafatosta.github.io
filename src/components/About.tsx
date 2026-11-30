import { useI18n } from "../i18n/useI18n";
import type { TranslationKey } from "../i18n/translations";
import { ArrowUpRight } from "lucide-react";

type SkillGroup = { title: TranslationKey; items: string[]; translated?: TranslationKey[] };
const skills: SkillGroup[] = [
  { title: "skills.programming", items: ["Rust", "Python", "Java"] },
  { title: "skills.web", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Tailwind CSS"], translated: ["skills.api"] },
  { title: "skills.desktop", items: ["GTK4", "Libadwaita", "Qt", "PyQt6"] },
  { title: "skills.linux", items: ["GNOME", "Flatpak"], translated: ["skills.integration"] },
  { title: "skills.engineering", items: ["Git", "CI/CD"], translated: ["skills.arch", "skills.sync", "skills.api", "skills.tests"] },
  { title: "skills.ux", items: [], translated: ["skills.design", "skills.access", "skills.platform"] },
];

const research = [
  ["research.telecom", "research.telecomText"],
  ["research.bio", "research.bioText"],
  ["research.web", "research.webText"],
] as const;

export default function About() {
  const { t } = useI18n();
  return (
    <section id="sobre" className="border-t py-16 md:py-24">
      <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-14">
        <h2 className="text-4xl font-normal tracking-tight md:text-5xl">{t("nav.about")}</h2>
        <div className="space-y-5">
          <p className="text-xl leading-relaxed text-neutral-200 md:text-2xl">{t("about.description")}</p>
          <p className="text-lg leading-relaxed text-muted-foreground">{t("about.focus")}</p>
          <a href="https://integra.ifba.edu.br/p/rafael-tosta-santos" className="inline-flex items-center gap-2 text-sm text-neutral-300 hover:text-white">{t("about.academicLink")} <ArrowUpRight size={16} /></a>
        </div>
      </div>
      <div className="mt-14 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-2 md:gap-14">
        <div>
          <h3 className="text-2xl font-normal">{t("about.education")}</h3>
          <div className="mt-6 space-y-5">
            {(["about.master", "about.degree"] as const).map(key => (
              <div key={key} className="border-l border-white/20 pl-4">
                <p className="text-neutral-200">{t(key)}</p>
                <p className="mt-1 text-sm text-muted-foreground">Universidade Estadual de Feira de Santana (UEFS)</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-normal">{t("about.teaching")}</h3>
          <p className="mt-6 leading-relaxed text-muted-foreground">{t("about.teachingText")}</p>
        </div>
      </div>
      <div className="mt-14 border-t border-white/15 pt-10">
        <h3 className="text-2xl font-normal">{t("about.research")}</h3>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {research.map(([title, description]) => (
            <div key={title}>
              <h4 className="text-lg font-medium text-neutral-200">{t(title)}</h4>
              <p className="mt-3 leading-relaxed text-muted-foreground">{t(description)}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-14 border-t border-white/15 pt-10">
        <h3 className="text-3xl font-normal tracking-tight">{t("skills.title")}</h3>
        <div className="mt-8 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(group => (
            <div key={group.title}>
              <h4 className="mb-4 text-sm font-medium uppercase tracking-wider text-muted-foreground">{t(group.title)}</h4>
              <ul className="flex flex-wrap gap-2">
                {[...group.items, ...(group.translated ?? []).map(key => t(key))].map(item => (
                  <li key={item} className="border border-white/20 px-3 py-1.5 text-sm text-neutral-200">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
