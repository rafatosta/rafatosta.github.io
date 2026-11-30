import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, ArrowUpRight, Mail } from "lucide-react";

import { useI18n } from "../i18n/useI18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

const links = [{ id: "inicio", label: "nav.home" }, { id: "sobre", label: "nav.about" }, { id: "projetos", label: "nav.projects" }, { id: "contato", label: "nav.contact" }] as const;
const projects = ["ZapZap", "DriveSync", "GTasks"];

export default function Hero() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("inicio");
  useEffect(() => {
    function updateScroll() {
      setScrolled(window.scrollY > 24);
      const current = links.map(link => document.getElementById(link.id)).filter((section): section is HTMLElement => section !== null).sort((a, b) => a.offsetTop - b.offsetTop).filter(section => section.getBoundingClientRect().top <= 120).at(-1);
      setActive(current?.id ?? "inicio");
    }
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => { window.removeEventListener("scroll", updateScroll); window.removeEventListener("resize", updateScroll); };
  }, []);
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") { setOpen(false); setProjectsOpen(false); }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);
  return (
    <>
    <div className="text-white">
      <header className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-6 px-6 py-5 transition-colors md:px-10 ${scrolled || open ? "bg-black/90 backdrop-blur-md" : "bg-black/20"}`}>
        <nav aria-label={t("nav.primary")} className="hidden items-center gap-8 text-sm uppercase tracking-[0.13em] lg:flex xl:gap-12">
          {links.map(link => link.id === "projetos" ? (
            <div key={link.id} className="relative flex items-center gap-1" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setProjectsOpen(false); }}>
              <a href="#projetos" aria-current={active === "projetos" ? "location" : undefined} className={`border-b py-2 hover:text-white ${active === "projetos" ? "border-white text-white" : "border-transparent text-white/85"}`} onClick={() => setProjectsOpen(false)}>{t("nav.projects")}</a>
              <button type="button" aria-label={t("nav.showProjects")} aria-expanded={projectsOpen} aria-controls="project-menu" onClick={() => setProjectsOpen(!projectsOpen)} className="grid size-7 place-items-center"><ChevronDown size={14} /></button>
              <div id="project-menu" hidden={!projectsOpen} className="absolute left-0 top-full min-w-44 border border-white/15 bg-black/95 p-2">
                {projects.map(name => <a key={name} href={`#projeto-${name.toLowerCase()}`} onClick={() => setProjectsOpen(false)} className="block px-4 py-3 text-xs hover:bg-white/10">{name}</a>)}
              </div>
            </div>
          ) : <a key={link.id} href={`#${link.id}`} aria-current={active === link.id ? "location" : undefined} onClick={() => setProjectsOpen(false)} className={`border-b py-2 transition-colors hover:border-white hover:text-white ${link.id === active ? "border-white text-white" : "border-transparent text-white/85"}`}>{t(link.label)}</a>)}
        </nav>
        <a href="#inicio" className="text-2xl tracking-wide lg:hidden">rtosta</a>
        <div className="ml-auto flex items-center gap-3 lg:gap-5">
          <LanguageSwitcher />
          <a href="https://github.com/rafatosta" aria-label="GitHub" className="hidden items-center gap-1 text-xs uppercase tracking-wider hover:opacity-70 sm:flex">GitHub <ArrowUpRight size={15} /></a>
          <a href="https://www.linkedin.com/in/rafael-tosta-2006874a/" aria-label="LinkedIn" className="hidden text-xs uppercase tracking-wider hover:opacity-70 sm:block">LinkedIn</a>
          <a href="mailto:rafa.ecomp@gmail.com" aria-label={t("contact.email")} className="hover:opacity-70"><Mail size={19} /></a>
          <button type="button" aria-label={open ? t("nav.close") : t("nav.open")} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="grid size-10 place-items-center lg:hidden">{open ? <X size={26} /> : <Menu size={26} />}</button>
        </div>
      </header>
      <nav id="mobile-menu" aria-label={t("nav.mobile")} hidden={!open} className={`fixed inset-0 z-40 flex-col items-center justify-center gap-7 bg-black/95 text-3xl uppercase tracking-wide lg:hidden ${open ? "flex" : "hidden"}`}>
        {links.map(link => <a key={link.id} href={`#${link.id}`} onClick={() => setOpen(false)} className="hover:opacity-60">{t(link.label)}</a>)}
      </nav>
    </div>
    <section id="inicio" className="hero relative isolate overflow-hidden bg-black text-white">
      <div className="hero-copy relative z-10 flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-[clamp(2rem,3.8vw,4rem)] font-normal uppercase leading-tight">Rafael Tosta</h1>
        <p className="mt-4 text-sm font-normal uppercase md:text-lg">{t("hero.tagline")}</p>
      </div>
    </section>
    </>
  );
}
