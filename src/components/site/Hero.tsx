import { MessageCircle } from "lucide-react";
import { Section } from "./Section";
import { profileData } from "@/data/profileData";
import { contactLinks } from "@/data/contactLinks";
import { images } from "@/data/images";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-hero)" }}
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-2 lg:pt-36">
        <div>
          <p className="mb-4 inline-flex rounded-full border border-cyan/40 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
            Narrador • Caster • Apresentador
          </p>
          <h1 className="text-4xl font-bold leading-[1.1] sm:text-5xl">
            {profileData.heroTitle}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">{profileData.heroSubtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-6 py-3 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" /> Entre em contato
            </a>
            <a
              href="#trabalhos"
              className="inline-flex items-center rounded-full border border-border px-6 py-3 font-semibold text-foreground transition-colors hover:border-cyan hover:text-cyan"
            >
              Ver trabalhos
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center rounded-full border border-border px-6 py-3 font-semibold text-foreground transition-colors hover:border-cyan hover:text-cyan"
            >
              Conhecer serviços
            </a>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {profileData.heroStats.map((s) => (
              <li
                key={s.label}
                className="rounded-xl border border-border bg-card/60 p-4 backdrop-blur-sm"
              >
                <p className="text-xl font-bold text-cyan">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-accent opacity-20 blur-2xl" aria-hidden="true" />
          <img
            src={images.hero}
            alt="Wolfz narrando em um evento de eSports com headset e microfone"
            className="relative w-full rounded-3xl border border-border object-cover shadow-card"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}