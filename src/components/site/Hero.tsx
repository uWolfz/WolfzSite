import { MessageCircle, Briefcase, Sparkles } from "lucide-react";
import { profileData } from "@/data/profileData";
import { contactLinks } from "@/data/contactLinks";
import { images } from "@/data/images";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24 lg:pt-36">
        <div>
          <ul className="mb-5 flex flex-wrap gap-2">
            {profileData.heroChips.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-cyan/40 bg-cyan/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-cyan"
              >
                {chip}
              </li>
            ))}
          </ul>
          <h1 className="text-4xl font-bold leading-[1.08] sm:text-5xl">{profileData.heroTitle}</h1>
          <p className="mt-5 max-w-xl text-lg text-foreground/90">{profileData.heroSubtitle}</p>
          <p className="mt-3 max-w-xl text-muted-foreground">{profileData.heroSupport}</p>

          <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-3">
            <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-base btn-white shadow-glow w-full">
              <MessageCircle className="h-5 w-5" aria-hidden="true" /> Entre em contato
            </a>
            <a href="/#trabalhos" className="btn-base btn-cyan w-full">
              <Briefcase className="h-5 w-5" aria-hidden="true" /> Ver trabalhos
            </a>
            <a href="/#servicos" className="btn-base btn-outline w-full">
              <Sparkles className="h-5 w-5" aria-hidden="true" /> Conhecer serviços
            </a>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {profileData.heroStats.map((s) => (
              <li
                key={s.label}
                className="flex flex-col items-center justify-center rounded-xl border border-border bg-card/70 px-3 py-4 text-center backdrop-blur-sm"
              >
                <p className="text-lg font-bold leading-tight text-cyan sm:text-xl">{s.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="absolute -inset-3 rounded-3xl bg-gradient-accent opacity-20 blur-2xl" aria-hidden="true" />
          <img
            src={images.hero}
            alt="Wolfz sorrindo com headset gamer em ambiente com iluminação neon"
            className="relative aspect-[4/5] w-full rounded-3xl border border-border object-cover shadow-card"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
