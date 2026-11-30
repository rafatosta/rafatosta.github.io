import Hero from "../components/Hero";

import Projects from "../components/Projects";

export default function Index() {
  return (
    <div className="dark">
      <div className="min-h-screen bg-background text-foreground">
        <Hero />
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <main>
            <Projects />
            <section id="sobre" className="grid gap-6 border-t py-14 md:grid-cols-2 md:py-20"><h2 className="text-3xl font-semibold tracking-tight">Sobre</h2><p className="max-w-xl text-lg leading-relaxed text-muted-foreground">Professor de Informática e desenvolvedor de software. Meu trabalho reúne educação, programação e desenvolvimento de projetos de software livre.</p></section>
            <section id="contato" className="grid gap-6 border-t py-14 md:grid-cols-2 md:py-20"><h2 className="text-3xl font-semibold tracking-tight">Contato</h2><div className="flex flex-col items-start gap-4 text-lg"><a href="mailto:rafa.ecomp@gmail.com">E-mail <span aria-hidden="true">↗</span></a><a href="https://www.linkedin.com/in/rafael-tosta-2006874a/">LinkedIn <span aria-hidden="true">↗</span></a><a href="https://github.com/rafatosta">GitHub <span aria-hidden="true">↗</span></a></div></section>
          </main>
          <footer className="flex flex-wrap justify-between gap-3 border-t py-6 text-sm text-muted-foreground"><span>© {new Date().getFullYear()} Rafael Tosta</span><a href="#inicio">Voltar ao início ↑</a></footer>
        </div>
      </div>
    </div>
  );
}
