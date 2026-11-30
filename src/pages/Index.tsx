import { useState } from "react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import Hero from "../components/Hero";

const projects = [
  { name: "ZapZap", category: "Comunicação · Linux", description: "Aplicativo de desktop para WhatsApp Web no Linux.", url: "https://github.com/rafatosta/zapzap", color: "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200", mark: "Z" },
  { name: "DriveSync", category: "Sincronização · Linux", description: "Cliente de sincronização de arquivos com armazenamento em nuvem.", url: "https://github.com/rafatosta/drivesync", color: "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200", mark: "DS" },
  { name: "GTasks", category: "Produtividade · Linux", description: "Aplicativo de organização de tarefas integrado ao Google Tasks.", url: "https://github.com/rafatosta/gtasks", color: "bg-violet-100 text-violet-900 dark:bg-violet-950 dark:text-violet-200", mark: "G" },
];

export default function Index() {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem("theme");
    return stored === "dark" || (stored === null && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });
  function toggleTheme() {
    const next = !dark;
    setDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }
  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b py-6">
            <a href="#inicio" className="text-xl font-semibold tracking-tight" aria-label="Início">RT.</a>
            <nav aria-label="Navegação principal" className="flex flex-wrap items-center gap-4 text-sm md:gap-7">
              <a href="#projetos">Projetos</a><a href="#sobre">Sobre</a><a href="#contato">Contato</a>
              <button type="button" className="grid size-9 place-items-center rounded-full hover:bg-muted" aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"} onClick={toggleTheme}>{dark ? <Sun size={19} /> : <Moon size={19} />}</button>
            </nav>
          </header>
          <main>
            <Hero />
            <section id="projetos" className="border-t py-14 md:py-20">
              <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3"><h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Projetos selecionados</h2><a href="https://github.com/rafatosta" className="inline-flex items-center gap-2 text-sm text-muted-foreground">Todos os projetos <ArrowUpRight size={16} /></a></div>
              <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
                {projects.map(project => (
                  <a key={project.name} href={project.url} className="group block">
                    <div aria-hidden="true" className={`grid aspect-[16/10] place-items-center text-7xl font-semibold tracking-tighter transition-opacity group-hover:opacity-80 ${project.color}`}>{project.mark}</div>
                    <div className="mt-4 flex items-center justify-between"><h3 className="text-2xl font-semibold">{project.name}</h3><ArrowUpRight size={20} /></div>
                    <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{project.category}</p>
                    <p className="mt-2 text-muted-foreground">{project.description}</p>
                  </a>
                ))}
              </div>
            </section>
            <section id="sobre" className="grid gap-6 border-t py-14 md:grid-cols-2 md:py-20"><h2 className="text-3xl font-semibold tracking-tight">Sobre</h2><p className="max-w-xl text-lg leading-relaxed text-muted-foreground">Professor de Informática e desenvolvedor de software. Meu trabalho reúne educação, programação e desenvolvimento de projetos de software livre.</p></section>
            <section id="contato" className="grid gap-6 border-t py-14 md:grid-cols-2 md:py-20"><h2 className="text-3xl font-semibold tracking-tight">Contato</h2><div className="flex flex-col items-start gap-4 text-lg"><a href="mailto:rafa.ecomp@gmail.com">E-mail <span aria-hidden="true">↗</span></a><a href="https://www.linkedin.com/in/rafael-tosta-2006874a/">LinkedIn <span aria-hidden="true">↗</span></a><a href="https://github.com/rafatosta">GitHub <span aria-hidden="true">↗</span></a></div></section>
          </main>
          <footer className="flex flex-wrap justify-between gap-3 border-t py-6 text-sm text-muted-foreground"><span>© {new Date().getFullYear()} Rafael Tosta</span><a href="#inicio">Voltar ao início ↑</a></footer>
        </div>
      </div>
    </div>
  );
}
