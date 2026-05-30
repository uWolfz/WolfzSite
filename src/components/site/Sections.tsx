import { useState } from "react";
import {
  MessageCircle, Mail, Play, Camera, Briefcase, AtSign, Music2,
  Mic, Presentation, Video, Megaphone, Tv, Users, Radio, GraduationCap,
  ExternalLink, ChevronDown, ArrowRight, type LucideIcon,
} from "lucide-react";
import { Section, SectionHeading, Reveal } from "./Section";
import { CTA, WhatsAppCTA } from "./CTA";
import { profileData } from "@/data/profileData";
import { services } from "@/data/services";
import { featuredWorks } from "@/data/featuredWorks";
import { games } from "@/data/games";
import { socialStats, totalFollowers } from "@/data/socialStats";
import { arretadosData } from "@/data/arretadosData";
import { arretadosFeaturedEvents } from "@/data/arretadosFeaturedEvents";
import { timeline } from "@/data/timeline";
import { adFormats, talkTopics, faq } from "@/data/extraData";
import { contactLinks } from "@/data/contactLinks";
import { images } from "@/data/images";

const iconMap: Record<string, LucideIcon> = {
  Mic, Presentation, Video, Megaphone, Tv, Users, Radio, GraduationCap,
  Youtube: Play, Instagram: Camera, Twitter: AtSign, Music2, Linkedin: Briefcase,
};

// ===================== SOBRE =====================
export function About() {
  return (
    <Section id="sobre" className="bg-card/30">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <img
            src={images.about}
            alt="Retrato profissional de Wolfz, Iago Matheus"
            className="aspect-[4/5] w-full rounded-3xl border border-border object-cover shadow-card"
            loading="lazy"
          />
        </Reveal>
        <div>
          <SectionHeading eyebrow="Sobre" title="Quem é Wolfz?" />
          <div className="space-y-4 text-muted-foreground">
            {profileData.about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {profileData.differentials.map((d) => (
          <div
            key={d}
            className="flex items-center justify-center rounded-xl border border-border bg-card px-4 py-4 text-center"
          >
            <p className="text-sm font-semibold">{d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ===================== SERVIÇOS =====================
export function Services() {
  return (
    <Section id="servicos">
      <SectionHeading
        eyebrow="Serviços"
        title="O que Wolfz entrega?"
        subtitle="Serviços para campeonatos, eventos, marcas, produtoras e projetos que precisam falar com o público gamer de forma clara, natural e profissional."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => {
          const Icon = iconMap[s.icon] ?? Mic;
          return (
            <div
              key={s.title}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-cyan/60"
            >
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold leading-snug">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{s.description}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {s.applications.map((a) => (
                  <li
                    key={a}
                    className="rounded-full border border-cyan/25 bg-cyan/5 px-2.5 py-1 text-[11px] font-medium text-cyan"
                  >
                    {a}
                  </li>
                ))}
              </ul>
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan hover:underline"
              >
                Solicitar proposta <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          );
        })}
      </div>
      <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-cyan/30 bg-gradient-to-r from-card to-card-elevated p-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-lg font-semibold">Quer levar Wolfz para seu projeto?</p>
        <WhatsAppCTA href={contactLinks.whatsapp} variant="cyan">Solicitar proposta</WhatsAppCTA>
      </div>
    </Section>
  );
}

// ===================== TRABALHOS =====================
const tagColors: Record<string, string> = {
  Narração: "text-cyan border-cyan/30 bg-cyan/10",
  Apresentação: "text-arretados-yellow border-arretados-yellow/30 bg-arretados-yellow/10",
  Cobertura: "text-blue border-blue/30 bg-blue/10",
  Publicidade: "text-arretados-red border-arretados-red/30 bg-arretados-red/10",
  Produção: "text-cyan border-cyan/30 bg-cyan/10",
  Evento: "text-foreground border-border bg-secondary",
  "Watch party": "text-blue border-blue/30 bg-blue/10",
  Presencial: "text-arretados-yellow border-arretados-yellow/30 bg-arretados-yellow/10",
  Arretados: "text-arretados-red border-arretados-red/30 bg-arretados-red/10",
};

export function FeaturedWorks() {
  const [expanded, setExpanded] = useState(false);
  const initial = 9;
  const list = expanded ? featuredWorks : featuredWorks.slice(0, initial);
  return (
    <Section id="trabalhos" className="bg-card/30">
      <SectionHeading
        eyebrow="Portfólio"
        title="Trabalhos em destaque"
        subtitle="Uma curadoria de projetos que conectam transmissão, palco, conteúdo, cobertura e marcas."
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((w) => (
          <div key={w.name} className="flex flex-col rounded-xl border border-border bg-card p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${tagColors[w.tag] ?? tagColors.Evento}`}>
                {w.tag}
              </span>
              <span className="text-xs text-muted-foreground">{w.year}</span>
            </div>
            <h3 className="text-sm font-semibold leading-snug">{w.name}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{w.area}</p>
          </div>
        ))}
      </div>
      {featuredWorks.length > initial && (
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="btn-base btn-outline px-5 py-2.5 text-sm"
          >
            {expanded ? "Ver menos" : "Ver mais trabalhos"}
            <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
          <a href="/#trajetoria" className="btn-base btn-cyan px-5 py-2.5 text-sm">
            Ver trajetória completa
          </a>
        </div>
      )}
    </Section>
  );
}

// ===================== ARRETADOS =====================
export function Arretados() {
  const [showAll, setShowAll] = useState(false);
  const events = showAll ? arretadosFeaturedEvents : arretadosFeaturedEvents.slice(0, 6);
  return (
    <section id="arretados" className="px-5 py-20 sm:px-8" style={{ background: "linear-gradient(135deg,#05070b 0%,#0b1118 100%)" }}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-4">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-arretados-red/40 bg-arretados-red/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-arretados-yellow">
            Produção • Arretados
          </span>
          <h2 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">{arretadosData.title}</h2>
          <p className="max-w-3xl text-lg text-muted-foreground">{arretadosData.subtitle}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4 text-muted-foreground">
            <p>{arretadosData.intro}</p>
            <div className="grid grid-cols-2 gap-2 pt-2 sm:grid-cols-4">
              {arretadosData.process.map((p, i) => (
                <span key={p} className="flex items-center justify-center rounded-full border-4 border-arretados-yellow/30 bg-arretados-yellow/5 px-3 py-1 text-center text-arretados-yellow text-xs">
                  {i + 1}. {p}
                </span>
              ))}
            </div>
            <p className="text-sm">{arretadosData.processText}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <CTA href={contactLinks.arretados.site} variant="cyan">Saiba mais</CTA>
              <CTA href={contactLinks.arretados.instagram} variant="outline">Ver no Instagram</CTA>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {arretadosData.services.map((s) => (
              <div key={s.title} className="rounded-xl border border-border bg-card-elevated p-4">
                <h3 className="text-sm font-semibold text-arretados-yellow">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <h3 className="mb-5 text-xl font-bold">Eventos em destaque</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((e) => (
              <div key={e.name} className="flex flex-col rounded-xl border border-border bg-card p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-arretados-red/30 bg-arretados-red/10 px-2.5 py-0.5 text-[11px] font-semibold text-arretados-red">
                    {e.format}
                  </span>
                  <span className="text-xs text-muted-foreground">{e.year}</span>
                </div>
                <h4 className="text-sm font-semibold leading-snug">{e.name}</h4>
                <p className="mt-1 text-xs text-muted-foreground">{e.scope}</p>
                {e.client && <p className="mt-1 text-xs text-cyan">{e.client}</p>}
                {e.tag && (
                  <span className="mt-2 inline-flex w-fit rounded-full border border-arretados-yellow/40 bg-arretados-yellow/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-arretados-yellow">
                    {e.tag}
                  </span>
                )}
              </div>
            ))}
          </div>
          {arretadosFeaturedEvents.length > 6 && (
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="btn-base btn-outline mt-6 px-5 py-2.5 text-sm"
            >
              {showAll ? "Ver menos" : "Ver mais eventos"}
              <ChevronDown className={`h-4 w-4 transition-transform ${showAll ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-12 rounded-2xl border border-arretados-yellow/25 bg-card-elevated p-6 text-center">
          <h3 className="text-xl font-bold">Quer produzir um campeonato ou evento?</h3>
          <div className="mx-auto mt-5 grid max-w-3xl gap-3 sm:grid-cols-3">
            <WhatsAppCTA href={contactLinks.whatsapp} variant="white" fullWidth>Falar com Wolfz</WhatsAppCTA>
            <CTA href={contactLinks.arretados.site} variant="cyan" fullWidth>Saiba mais sobre a Arretados</CTA>
            <CTA href={contactLinks.arretados.instagram} variant="outline" fullWidth>Ver Arretados no Instagram</CTA>
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">Contato da Arretados: {contactLinks.arretados.email}</p>
        </div>
      </div>
    </section>
  );
}

// ===================== JOGOS =====================
export function GamesSection() {
  return (
    <Section className="bg-card/30">
      <SectionHeading eyebrow="Modalidades" title="Jogos e comunidades" />
      <div className="flex flex-wrap gap-2.5">
        {games.map((g) => (
          <span
            key={g}
            className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-cyan hover:text-cyan"
          >
            {g}
          </span>
        ))}
      </div>
      <p className="mt-7 max-w-2xl text-muted-foreground">
        Cada jogo tem ritmo, vocabulário e público próprio. A entrega muda conforme o campeonato, a marca e a comunidade.
      </p>
    </Section>
  );
}

// ===================== REDES SOCIAIS =====================
export function SocialSection() {
  return (
    <Section id="redes">
      <SectionHeading
        eyebrow="Redes sociais"
        title="Presença digital consolidada"
        subtitle="Canais próprios para conteúdo, comunidade, campanhas, transmissões e ativações."
      />
      <p className="mb-8 inline-flex rounded-full border border-cyan/40 bg-cyan/5 px-4 py-2 font-semibold text-cyan">
        {totalFollowers}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {socialStats.map((p) => {
          const Icon = iconMap[p.icon] ?? Play;
          return (
            <div key={p.key} className="flex-col rounded-2xl border border-border bg-card p-5 flex items-start justify-start px-[20px]">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-xs text-muted-foreground">{p.handle}</span>
              </div>
              <h3 className="mt-3 text-base font-semibold">{p.name}</h3>
              <p className="text-lg font-bold text-cyan">{p.headline}</p>
              <p className="mt-1.5 text-sm text-muted-foreground">{p.usage}</p>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {p.metrics.map((m) => (
                  <div key={m.label} className="rounded-lg border border-border bg-card-elevated px-2 py-2 text-center">
                    <p className="text-sm font-bold text-cyan">{m.value}</p>
                    <p className="text-[10px] leading-tight text-muted-foreground">{m.label}</p>
                  </div>
                ))}
              </div>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan hover:underline"
              >
                Ver perfil <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          );
        })}
      </div>
      <p className="mt-6 text-xs text-muted-foreground">
        Números sujeitos a atualização conforme o período analisado.
      </p>
    </Section>
  );
}

// ===================== PUBLICIDADE =====================
export function AdsSection() {
  return (
    <Section className="bg-card/30">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <img
          src={images.authority}
          alt="Wolfz narrando ao microfone em um evento de eSports"
          className="aspect-[4/5] w-full rounded-3xl border border-border object-cover shadow-card lg:aspect-square"
          loading="lazy"
        />
        <div>
          <SectionHeading eyebrow="Marcas" title="Publicidade gamer sem linguagem forçada" />
          <p className="text-muted-foreground">
            Wolfz entrega campanhas com linguagem nativa para o público gamer, usando conteúdo, transmissão e presença de comunidade para gerar atenção, associação e conversão.
          </p>
          <ul className="my-6 flex flex-wrap gap-2">
            {adFormats.map((f) => (
              <li key={f} className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
                {f}
              </li>
            ))}
          </ul>
          <WhatsAppCTA href={contactLinks.whatsapp} variant="cyan">Solicitar proposta comercial</WhatsAppCTA>
        </div>
      </div>
    </Section>
  );
}

// ===================== PALESTRAS =====================
export function TalksSection() {
  return (
    <Section>
      <SectionHeading eyebrow="Palestras" title="Palestras, painéis e conversas sobre eSports" />
      <p className="mb-7 max-w-2xl text-muted-foreground">
        Wolfz participa de eventos, talks e painéis sobre carreira, criação de conteúdo, comunidades, bastidores de transmissão e oportunidades no mercado gamer.
      </p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {talkTopics.map((t) => (
          <div key={t} className="flex items-center justify-center rounded-xl border border-border bg-card p-4 text-center text-sm font-medium">
            {t}
          </div>
        ))}
      </div>
      <div className="mt-8">
        <WhatsAppCTA href={contactLinks.whatsapp} variant="cyan">Convidar para palestra ou painel</WhatsAppCTA>
      </div>
    </Section>
  );
}

// ===================== TRAJETÓRIA =====================
function YearAccordion({ entry, defaultOpen }: { entry: { period: string; items: string[] }; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
      >
        <span className="font-display text-lg font-bold text-cyan">{entry.period}</span>
        <ChevronDown className={`h-5 w-5 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && (
        <ul className="space-y-2 border-t border-border px-5 py-4 text-sm text-muted-foreground">
          {entry.items.map((i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
              <span>{i}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function TimelineSection() {
  return (
    <Section id="trajetoria" className="bg-card/30">
      <SectionHeading
        eyebrow="Histórico"
        title="Experiências que construíram a história de Wolfz"
        subtitle="Uma curadoria dos campeonatos, transmissões, eventos e projetos que marcaram a trajetória de Wolfz, dos trabalhos mais recentes aos primeiros passos."
      />
      <div className="grid gap-3">
        {timeline.map((entry, idx) => (
          <YearAccordion key={entry.period} entry={entry} defaultOpen={idx === 0} />
        ))}
      </div>
    </Section>
  );
}

// ===================== FAQ =====================
export function FaqSection() {
  return (
    <Section>
      <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" />
      <div className="space-y-3">
        {faq.map((item) => (
          <details key={item.q} className="group rounded-xl border border-border bg-card p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold marker:hidden">
              {item.q}
              <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="mt-3 text-sm text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

// ===================== CONTATO =====================
export function ContactSection() {
  return (
    <Section id="contato">
      <div className="rounded-3xl border border-cyan/25 p-8 sm:p-10" style={{ background: "var(--gradient-brand)" }}>
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-glow">Contato</p>
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Vamos conversar?</h2>
          <p className="mt-4 text-lg text-foreground/90">
            Para campeonatos, eventos, campanhas, locuções, palestras, coberturas ou produção de projetos em eSports, fale direto pelos canais abaixo.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-3">
            <WhatsAppCTA href={contactLinks.whatsapp} variant="white" fullWidth />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <CTA href={contactLinks.emailLink} variant="outline" external={false} fullWidth icon={<Mail className="h-5 w-5" aria-hidden="true" />}>
                Enviar e-mail
              </CTA>
              <CTA href={contactLinks.socials.instagram} variant="outline" fullWidth icon={<Camera className="h-5 w-5" aria-hidden="true" />}>
                Ver Instagram
              </CTA>
              <CTA href={contactLinks.socials.youtube} variant="outline" fullWidth icon={<Play className="h-5 w-5" aria-hidden="true" />}>
                Ver YouTube
              </CTA>
              <CTA href={contactLinks.socials.linkedin} variant="outline" fullWidth icon={<Briefcase className="h-5 w-5" aria-hidden="true" />}>
                Ver LinkedIn
              </CTA>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/15 bg-background/30 p-4">
              <p className="text-xs text-foreground/70">WhatsApp</p>
              <p className="font-semibold">{contactLinks.whatsappDisplay}</p>
            </div>
            <div className="rounded-xl border border-white/15 bg-background/30 p-4">
              <p className="text-xs text-foreground/70">E-mail</p>
              <p className="break-all font-semibold">{contactLinks.email}</p>
            </div>
            <div className="rounded-xl border border-white/15 bg-background/30 p-4">
              <p className="text-xs text-foreground/70">Redes</p>
              <p className="font-semibold">{contactLinks.handle}</p>
            </div>
            <div className="rounded-xl border border-white/15 bg-background/30 p-4">
              <p className="text-xs text-foreground/70">LinkedIn</p>
              <p className="font-semibold">Iago “Wolfz” Matheus</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ===================== FOOTER =====================
export function Footer() {
  const links = [
    { label: "Início", href: "/#inicio" },
    { label: "Sobre", href: "/#sobre" },
    { label: "Serviços", href: "/#servicos" },
    { label: "Trabalhos", href: "/#trabalhos" },
    { label: "Arretados", href: "/#arretados" },
    { label: "Redes", href: "/#redes" },
    { label: "Contato", href: "/#contato" },
  ];
  return (
    <footer id="direitos" className="border-t border-border bg-navy px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <a href="/#inicio" className="flex items-center gap-3">
            <img src={images.logo} alt="Logo do Wolfz" className="h-10 w-10 object-contain" />
            <span className="font-display text-lg font-bold">WOLFZ</span>
          </a>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-muted-foreground hover:text-cyan">{l.label}</a>
            ))}
            <a href="/#direitos" className="text-muted-foreground hover:text-cyan">Direitos reservados</a>
          </nav>
        </div>

        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          <a href={contactLinks.socials.youtube} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-cyan">YouTube</a>
          <a href={contactLinks.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-cyan">Instagram</a>
          <a href={contactLinks.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-cyan">X/Twitter</a>
          <a href={contactLinks.socials.tiktok} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-cyan">TikTok</a>
          <a href={contactLinks.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-cyan">LinkedIn</a>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">
          <p className="font-semibold text-foreground">© 2026 Wolfz. Todos os direitos reservados.</p>
          <p className="mt-2 max-w-3xl">
            Todo o conteúdo deste site — incluindo imagens, textos, identidade, vídeos, materiais comerciais e informações profissionais de Iago “Wolfz” Matheus — é protegido por direitos autorais e não pode ser utilizado, reproduzido ou distribuído sem autorização prévia.
          </p>
          <p className="mt-3">Contato: {contactLinks.email} · {contactLinks.whatsappDisplay}</p>
          <p className="mt-1">Redes: {contactLinks.handle}</p>
        </div>
      </div>
    </footer>
  );
}
