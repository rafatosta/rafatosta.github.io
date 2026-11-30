import { useState } from "react";
import { Menu, X } from "lucide-react";
import profileImage from "@/assets/profile.jpg";

const links = [{ id: "inicio", label: "Início" }, { id: "projetos", label: "Projetos" }, { id: "sobre", label: "Sobre" }, { id: "contato", label: "Contato" }];

export default function Hero() {
  const [open, setOpen] = useState(false);
  return (
    <section id="inicio" className="relative isolate min-h-svh overflow-hidden bg-black text-white">
      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-8 md:px-10 md:py-14">
        <a href="#inicio" className="text-2xl font-normal tracking-wide">rtosta</a>
        <button type="button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen(!open)} className="grid size-11 place-items-center">
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>
      {open && <nav id="main-menu" aria-label="Navegação principal" onKeyDown={event => { if (event.key === "Escape") setOpen(false); }} className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-7 bg-black/95 text-3xl uppercase tracking-wide">
        {links.map(link => <a key={link.id} href={`#${link.id}`} onClick={() => setOpen(false)} className="transition-opacity hover:opacity-60">{link.label}</a>)}
      </nav>}
      <div className="portrait-stage" aria-hidden="true"><img src="https://github.com/rafatosta.png?size=1024" alt="" onError={event => { if (event.currentTarget.getAttribute("src") !== profileImage) event.currentTarget.src = profileImage; }} className="portrait-photo" fetchPriority="high" /></div>
      <div className="hero-copy relative z-10 flex min-h-svh flex-col items-center justify-center px-6 text-center">
        <h1 className="text-[clamp(2rem,3.8vw,4rem)] font-normal uppercase leading-tight">Rafael Tosta</h1>
        <p className="mt-4 text-sm font-normal uppercase md:text-lg">Informática e Educação</p>
      </div>
    </section>
  );
}
