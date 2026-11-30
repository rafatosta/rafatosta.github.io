import Hero from "../components/Hero";

import Projects from "../components/Projects";

export default function Index() {
  return (
    <div className="dark">
      <div className="min-h-screen bg-background text-foreground">
        <Hero />
        <nav aria-label="Atalhos para projetos" className="bg-white text-neutral-800">
          <div className="mx-auto grid max-w-6xl grid-cols-3 items-center gap-2 px-4 py-3 md:gap-8 md:px-10 md:py-5">
            {["ZapZap", "DriveSync", "GTasks"].map(name => (
              <a key={name} href={`#projeto-${name.toLowerCase()}`} className="group flex min-w-0 flex-col items-center justify-center gap-1.5 py-1 transition-opacity hover:opacity-65 focus-visible:outline-neutral-800 sm:flex-row sm:gap-3">
                <img src={`/projects/${name.toLowerCase()}.svg`} alt="" width={48} height={48} className="size-9 object-contain grayscale transition-[filter] group-hover:grayscale-0 md:size-12" />
                <span className="text-xs font-medium tracking-wide sm:text-base md:text-lg">{name}</span>
              </a>
            ))}
          </div>
        </nav>
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <main>
            <Projects />
            <section id="sobre" className="grid gap-6 border-t py-14 md:grid-cols-2 md:py-20"><h2 className="text-3xl font-semibold tracking-tight">Sobre</h2><p className="max-w-xl text-lg leading-relaxed text-muted-foreground">Professor de Informática e desenvolvedor de software. Meu trabalho reúne educação, programação e desenvolvimento de projetos de software livre.</p></section>
            <section id="contato" className="grid gap-6 border-t py-14 md:grid-cols-2 md:py-20"><h2 className="text-3xl font-semibold tracking-tight">Contato</h2><div className="flex flex-col items-start gap-4 text-lg"><a href="mailto:rafa.ecomp@gmail.com">E-mail <span aria-hidden="true">↗</span></a><a href="https://www.linkedin.com/in/rafael-tosta-2006874a/">LinkedIn <span aria-hidden="true">↗</span></a><a href="https://github.com/rafatosta">GitHub <span aria-hidden="true">↗</span></a></div></section>
          </main>
          <footer className="flex flex-wrap justify-between gap-3 border-t py-6 text-sm text-muted-foreground"><span>© {new Date().getFullYear()} Rafael Tosta</span><div className="flex flex-wrap items-center gap-x-6 gap-y-3"><a href="https://github.com/sponsors/rafatosta" className="transition-colors hover:text-foreground">GitHub Sponsors <span aria-hidden="true">↗</span></a><a href="#inicio" className="transition-colors hover:text-foreground">Voltar ao início ↑</a></div></footer>
        </div>
      </div>
    </div>
  );
}
