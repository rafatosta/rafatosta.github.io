import { ArrowUp, ArrowUpRight, Coffee, Heart, Mail } from "lucide-react";
import { useI18n } from "../i18n/useI18n";
import Hero, { Header } from "../components/Hero";
import Projects from "../components/Projects";
import About from "../components/About";

export default function Index() {
  const { t } = useI18n();
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Projects />
        <About />
        <section id="apoie" className="wrap support">
          <div>
            <h2>{t("support.title")}</h2>
            <p>{t("support.text")}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a className="btn primary" href="https://ko-fi.com/rafaeltosta"><Coffee size={18} />Ko-fi</a>
            <a className="btn" href="https://github.com/sponsors/rafatosta"><Heart size={17} />GitHub Sponsors</a>
          </div>
        </section>
        <section id="contato" className="wrap flex flex-wrap items-center justify-between gap-8 py-20">
          <h2>{t("nav.contact")}</h2>
          <div className="flex flex-wrap gap-x-9 gap-y-5">
            <a className="text-link" href="mailto:rafa.ecomp@gmail.com"><Mail size={17} />rafa.ecomp@gmail.com</a>
            <a className="text-link" href="https://www.linkedin.com/in/rafael-tosta-2006874a/">LinkedIn <ArrowUpRight size={17} /></a>
            <a className="text-link" href="https://github.com/rafatosta">GitHub <ArrowUpRight size={17} /></a>
          </div>
        </section>
      </main>
      <footer className="wrap flex flex-wrap justify-between gap-3 py-7 text-sm">
        <span>© {new Date().getFullYear()} Rafael Tosta</span>
        <a className="inline-flex items-center gap-2" href="#inicio">{t("footer.back")} <ArrowUp size={15} /></a>
      </footer>
    </>
  );
}
