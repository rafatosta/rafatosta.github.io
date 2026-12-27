import { ArrowUpRight, BookOpen, Cpu, GraduationCap, PanelsTopLeft, Shapes, Gamepad2 } from "lucide-react";
import { useI18n } from "../i18n/useI18n";

const resources = [
  ["sim", Cpu, "https://github.com/rafatosta/simulador_so"],
  ["web", PanelsTopLeft, "https://github.com/rafatosta/SNCT-IFBA-2024"],
  ["craft", Shapes, "https://github.com/rafatosta/craftpy"],
  ["game", Gamepad2, "https://rtosta.com/lear-memory-game/"],
] as const;

const papers = [
  ["2024", "SBES", "research.craft", "10.5753/sbes.2024.3564"],
  ["2018", "IEEE Latin America Transactions", "research.wave", "10.1109/TLA.2018.8327397"],
  ["2015", "PLOS ONE", "research.epibot", "10.1371/journal.pone.0124786"],
] as const;

export default function About() {
  const { t } = useI18n();
  return (
    <>
      <section id="educacao" className="wrap split">
        <div>
          <h2>{t("nav.education")}</h2>
          <p>{t("education.text")}</p>
        </div>
        <div className="rows">
          {resources.map(([key, Icon, href]) => (
            <a key={key} href={href}>
              <Icon className="accent" size={22} />
              <div><h3>{t(`education.${key}`)}</h3><p>{t(`education.${key}Text`)}</p></div>
              <ArrowUpRight size={18} />
            </a>
          ))}
        </div>
      </section>
      <section id="pesquisa" className="wrap split">
        <div>
          <h2>{t("nav.research")}</h2>
          <p>{t("research.text")}</p>
          <div className="mt-6 flex flex-wrap gap-5">
            <a className="text-link" href="https://lattes.cnpq.br/2619459135774106">{t("research.lattes")} <ArrowUpRight size={16} /></a>
            <a className="text-link" href="https://integra.ifba.edu.br/p/rafael-tosta-santos">{t("research.integra")} <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="rows">
          {papers.map(([year, journal, key, doi]) => (
            <a key={doi} href={`https://doi.org/${doi}`}>
              <span className="accent font-mono text-sm">{year}</span>
              <div><h3>{t(key)}</h3><p>{journal}</p></div>
              <ArrowUpRight size={18} />
            </a>
          ))}
        </div>
      </section>
      <section id="sobre" className="wrap split">
        <div>
          <h2>{t("hero.about")}</h2>
          <p>{t("about.text")}</p>
          <p>{t("about.focus")}</p>
        </div>
        <div className="rows">
          {([["about.master", GraduationCap, 2016], ["about.degree", BookOpen, 2014]] as const).map(([key, Icon, year]) =>
            <div key={key}>
              <Icon className="accent" size={22} />
              <div><h3>{t(key)}</h3><p>Universidade Estadual de Feira de Santana · {year}</p></div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
