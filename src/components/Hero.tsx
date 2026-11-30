import profileImage from "@/assets/profile.jpg";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="inicio" className="grid items-center gap-10 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
      <div>
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Professor · Desenvolvedor</p>
        <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl lg:text-8xl">Rafael Tosta<span className="text-muted-foreground">.</span></h1>
        <p className="mt-5 text-2xl tracking-tight md:text-3xl">Informática &amp; Educação</p>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">Trabalho na área de programação, educação e inovação tecnológica, desenvolvendo pesquisas e projetos que aproximam a teoria da prática.</p>
        <div className="mt-8 flex flex-wrap gap-5">
          <a className="inline-flex items-center gap-2 font-medium underline underline-offset-4" href="#projetos">Conheça meus projetos <ArrowDown size={17} /></a>
          <a className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground" href="https://github.com/rafatosta">GitHub <ArrowUpRight size={17} /></a>
        </div>
      </div>
      <img src={profileImage} alt="Rafael Tosta" className="aspect-[4/5] max-h-[480px] w-full object-cover object-center grayscale" />
    </section>
  );
}
