import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowDown, ArrowUpRight, CodeXml, Heart } from "lucide-react";
import { useI18n } from "../i18n/useI18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import Wave from "./Wave";

const links = [
  ["inicio", "nav.home"], ["projetos", "nav.projects"],
  ["educacao", "nav.education"], ["pesquisa", "nav.research"],
  ["sobre", "nav.about"], ["apoie", "nav.support"], ["contato", "nav.contact"],
] as const;

export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inicio");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id));
    function update() {
      const end = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.filter(el => el && el.getBoundingClientRect().top <= 110).at(-1);
      setActive(end ? (location.hash === "#apoie" ? "apoie" : "contato") : current?.id ?? "inicio");
    }
    function close() { setOpen(false); update(); }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", close);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", close);
      window.removeEventListener("resize", close);
    };
  }, []);

  return (
    <header onKeyDown={e => {
      if (e.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); }
    }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <a href="#conteudo" className="skip">{t("nav.skip")}</a>
      <div className="wrap flex h-[76px] items-center justify-between gap-6">
        <a href="#inicio" className="brand" onClick={() => setOpen(false)}>
          <CodeXml size={32} strokeWidth={2.5} />rtosta
        </a>
        <div className="flex items-center gap-5 lg:order-last">
          <LanguageSwitcher />
          <a className="contact-link hidden lg:inline-flex" href="#contato">{t("nav.contact")} <ArrowUpRight size={17} /></a>
          <button ref={toggle} type="button" aria-expanded={open} aria-controls="menu"
            aria-label={t(open ? "nav.close" : "nav.open")}
            className="grid size-11 place-items-center lg:hidden" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="menu" aria-label={t("nav.primary")} className={open ? "expanded" : ""}>
          {links.map(([id, label]) =>
            <a key={id} href={`#${id}`} className={id === "contato" ? "lg:hidden" : ""}
              aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>
              {id === "apoie" && <Heart className="mr-1.5 inline" size={15} />}{t(label)}
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}

export default function Hero() {
  const { t } = useI18n();
  return (
    <section id="inicio" className="hero">
      <Wave />
      <div className="wrap relative">
        <h1>Rafael Tosta<span>.</span></h1>
        <p className="role">{t("hero.tagline")}</p>
        <p className="intro">{t("hero.text")}</p>
        <div className="flex flex-wrap items-center gap-3">
          <a className="btn primary" href="#projetos">{t("hero.projects")} <ArrowDown size={17} /></a>
          <a className="btn" href="#sobre">{t("hero.about")}</a>
        </div>
      </div>
    </section>
  );
}
