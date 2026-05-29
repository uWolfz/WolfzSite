import { MessageCircle, Mail, Youtube, Instagram, Twitter, ExternalLink, Plus } from "lucide-react";
import { Section, SectionHeading, Reveal } from "./Section";
import { profileData } from "@/data/profileData";
import { services } from "@/data/services";
import { featuredWorks } from "@/data/featuredWorks";
import { games } from "@/data/games";
import { socialStats, totalFollowers } from "@/data/socialStats";
import { arretadosData } from "@/data/arretadosData";
import { timeline } from "@/data/timeline";
import { adFormats, talkTopics, faq } from "@/data/extraData";
import { contactLinks } from "@/data/contactLinks";
import { images } from "@/data/images";

function CtaButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-6 py-3 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" /> {children}
    </a>
  );
}

export function About() {
  return (
    <Section id="sobre" className="bg-card/30">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <img
            src={images.about}
            alt="Retrato profissional de Wolfz, Iago Matheus"
            className="w-full rounded-3xl border border-border object-cover shadow-card"
            loading="lazy"
          />
        </Reveal>
        <div>
          <SectionHeading eyebrow="Sobre" title="Quem é Wolfz" />
          <div className="space-y-4 text-muted-foreground">
            <p>
              Me chamo Iago Matheus, sou natural de Aracaju, Sergipe, e no cenário dos eSports sou
              conhecido como Wolfz. Atuo como narrador, caster, apresentador, criador de conteúdo,
              comentarista e produtor de experiências no mercado gamer.
            </p>
            <p>
              Minha entrega combina ritmo de transmissão, leitura competitiva e comunicação direta com
              a comunidade. A ideia é simples: fazer o público entender, torcer e se conectar com o que
              está acontecendo na tela, no palco ou na campanha.
            </p>
            <p>
              Tenho experiência em campeonatos, eventos, watch parties, ativações de marca, coberturas e
              conteúdos para diferentes modalidades. Minha base é o Nordeste, mas minha atuação passa por
              projetos nacionais e oportunidades internacionais.
            </p>
          </div>
        </div>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profileData.differentials.map((d) => (
          <div key={d} className="rounded-xl border border-border bg-card p-5">
            <p className="font-medium">{d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Services() {
  return (
    <Section id="servicos">
      <SectionHeading
        eyebrow="Serviços"
        title="O que eu posso entregar"
        subtitle="Serviços para campeonatos, marcas, eventos, produtoras e projetos que querem falar com o público gamer de forma clara, profissional e natural."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <div
            key={s.title}
            className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-cyan/60"
          >
            <h3 className="text-lg font-semibold">{s.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground">{s.description}</p>
            {s.applications && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.applications.map((a) => (
                  <li
                    key={a}
                    className="rounded-full border border-cyan/30 bg-cyan/5 px-3 py-1 text-xs font-medium text-cyan"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
      <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl border border-cyan/30 bg-card p-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xl font-semibold">Quer levar o Wolfz para seu projeto?</p>
        <CtaButton href={contactLinks.whatsapp}>Solicitar proposta</CtaButton>
      </div>
    </Section>
  );
}

export function FeaturedWorks() {
  return (
    <Section id="trabalhos" className="bg-card/30">
      <SectionHeading eyebrow="Portfólio" title="Projetos e trabalhos em destaque" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featuredWorks.map((w) => (
          <div key={w.name} className="flex flex-col rounded-2xl border border-border bg-card p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="rounded-full bg-cyan/10 px-3 py-1 text-xs font-semibold text-cyan">
                {w.category}
              </span>
              <span className="text-xs text-muted-foreground">{w.year}</span>
            </div>
            <h3 className="text-base font-semibold leading-snug">{w.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{w.area}</p>
            {w.description && <p className="mt-2 text-sm text-muted-foreground">{w.description}</p>}
            {w.link && (
              <a
                href={w.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-cyan hover:underline"
              >
                Ver projeto <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        ))}
      </div>
      <div className="mt-10">
        <a
          href="#trajetoria"
          className="inline-flex items-center rounded-full border border-border px-6 py-3 font-semibold transition-colors hover:border-cyan hover:text-cyan"
        >
          Ver trajetória completa
        </a>
      </div>
    </Section>
  );
}

export function Arretados() {
  return (
    <Section id="arretados">
      <SectionHeading eyebrow="Produção" title="Produção de eventos com a Arretados" />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 text-muted-foreground">
          <p>{arretadosData.intro}</p>
          <p>{arretadosData.support}</p>
          <div className="flex flex-wrap gap-2 pt-2">
            {arretadosData.process.map((p, i) => (
              <span key={p} className="rounded-full border border-cyan/30 px-3 py-1 text-sm text-cyan">
                {i + 1}. {p}
              </span>
            ))}
          </div>
          <CtaButton href={contactLinks.whatsapp}>Quero produzir um evento</CtaButton>
        </div>
        <div className="grid gap-4">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-3 text-lg font-semibold">Serviços da Arretados</h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {arretadosData.services.map((s) => (
                <li key={s} className="text-sm text-muted-foreground">• {s}</li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="mb-3 text-base font-semibold">Eventos realizados</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {arretadosData.events.map((e) => <li key={e}>• {e}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="mb-3 text-base font-semibold">Diferenciais</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {arretadosData.differentials.map((e) => <li key={e}>• {e}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function GamesSection() {
  return (
    <Section className="bg-card/30">
      <SectionHeading eyebrow="Modalidades" title="Experiência em diferentes jogos e comunidades" />
      <div className="flex flex-wrap gap-3">
        {games.map((g) => (
          <span
            key={g}
            className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-cyan hover:text-cyan"
          >
            {g}
          </span>
        ))}
      </div>
      <p className="mt-8 max-w-2xl text-muted-foreground">
        Cada jogo tem ritmo, linguagem e comunidade própria. A entrega do Wolfz se adapta ao formato do
        campeonato, ao perfil da marca e ao público da transmissão.
      </p>
    </Section>
  );
}

export function SocialSection() {
  return (
    <Section id="redes">
      <SectionHeading
        eyebrow="Redes sociais"
        title="Presença digital consolidada"
        subtitle="Canais próprios para conteúdo, comunidade, campanhas, transmissões e ativações."
      />
      <p className="mb-8 inline-flex rounded-full border border-cyan/40 px-4 py-2 font-semibold text-cyan">
        {totalFollowers}
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        {socialStats.map((p) => (
          <a
            key={p.key}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl border border-border bg-card p-6 transition-colors hover:border-cyan/60"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <span className="font-semibold text-cyan">{p.headline}</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{p.usage}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {p.metrics.map((m) => (
                <div key={m.label} className="rounded-lg border border-border px-3 py-2">
                  <p className="text-sm font-bold text-cyan">{m.value}</p>
                  <p className="text-xs text-muted-foreground">{m.label}</p>
                </div>
              ))}
            </div>
          </a>
        ))}
      </div>
      <p className="mt-6 text-xs text-muted-foreground">
        Números sujeitos a atualização conforme período analisado.
      </p>
    </Section>
  );
}

export function AdsSection() {
  return (
    <Section className="bg-card/30">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <img
          src={images.authority}
          alt="Wolfz comemorando, em ensaio para campanhas e publicidade gamer"
          className="w-full rounded-3xl border border-border object-cover shadow-card"
          loading="lazy"
        />
        <div>
          <SectionHeading
            eyebrow="Marcas"
            title="Para marcas que querem falar com o público gamer sem parecer deslocadas"
          />
          <p className="text-muted-foreground">
            Wolfz entrega campanhas com linguagem nativa, presença de comunidade e formatos pensados
            para gerar atenção, associação e conversão. As ativações podem acontecer em vídeos, reels,
            stories, lives, eventos, transmissões, coberturas e conteúdos multiplataforma.
          </p>
          <ul className="my-6 flex flex-wrap gap-2">
            {adFormats.map((f) => (
              <li key={f} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                {f}
              </li>
            ))}
          </ul>
          <CtaButton href={contactLinks.whatsapp}>Solicitar proposta comercial</CtaButton>
        </div>
      </div>
    </Section>
  );
}

export function TalksSection() {
  return (
    <Section>
      <SectionHeading eyebrow="Palestras" title="Palestras, painéis e conversas sobre eSports" />
      <p className="mb-8 max-w-2xl text-muted-foreground">
        Wolfz também participa de eventos, talks e painéis sobre carreira, comunidade, criação de
        conteúdo, bastidores de transmissão, mercado competitivo, marcas e oportunidades dentro dos
        eSports.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {talkTopics.map((t) => (
          <div key={t} className="rounded-xl border border-border bg-card p-4 text-sm font-medium">
            {t}
          </div>
        ))}
      </div>
      <div className="mt-8">
        <CtaButton href={contactLinks.whatsapp}>Convidar para palestra ou painel</CtaButton>
      </div>
    </Section>
  );
}

export function TimelineSection() {
  return (
    <Section id="trajetoria" className="bg-card/30">
      <SectionHeading eyebrow="Histórico" title="Trajetória" />
      <div className="relative space-y-10 border-l border-border pl-6">
        {timeline.map((entry) => (
          <div key={entry.period} className="relative">
            <span className="absolute -left-[31px] top-1 h-4 w-4 rounded-full bg-gradient-accent shadow-glow" aria-hidden="true" />
            <h3 className="text-xl font-bold text-cyan">{entry.period}</h3>
            <ul className="mt-3 space-y-1 text-muted-foreground">
              {entry.items.map((i) => <li key={i}>• {i}</li>)}
            </ul>
          </div>
        ))}
      </div>
      {/* Botão admin-friendly: indica que a seção é fácil de editar em src/data/timeline.ts */}
      <div className="mt-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-cyan/40 px-5 py-3 text-sm text-cyan">
          <Plus className="h-4 w-4" aria-hidden="true" /> Adicionar novo trabalho (edite src/data/timeline.ts)
        </span>
      </div>
    </Section>
  );
}

export function FaqSection() {
  return (
    <Section>
      <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" />
      <div className="space-y-3">
        {faq.map((item) => (
          <details key={item.q} className="group rounded-xl border border-border bg-card p-5">
            <summary className="cursor-pointer list-none font-semibold marker:hidden">
              {item.q}
            </summary>
            <p className="mt-3 text-sm text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function ContactSection() {
  return (
    <Section id="contato" className="bg-card/30">
      <SectionHeading
        eyebrow="Contato"
        title="Vamos conversar?"
        subtitle="Para campeonatos, eventos, campanhas, locuções, palestras, coberturas ou produção de projetos em eSports, entre em contato pelos canais abaixo."
      />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="flex flex-wrap gap-3">
          <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-6 py-3 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105">
            <MessageCircle className="h-5 w-5" aria-hidden="true" /> Chamar no WhatsApp
          </a>
          <a href={contactLinks.emailLink} className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-semibold transition-colors hover:border-cyan hover:text-cyan">
            <Mail className="h-5 w-5" aria-hidden="true" /> Enviar e-mail
          </a>
          <a href={contactLinks.socials.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-semibold transition-colors hover:border-cyan hover:text-cyan">
            <Instagram className="h-5 w-5" aria-hidden="true" /> Ver Instagram
          </a>
          <a href={contactLinks.socials.youtube} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-semibold transition-colors hover:border-cyan hover:text-cyan">
            <Youtube className="h-5 w-5" aria-hidden="true" /> Ver YouTube
          </a>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">WhatsApp</p>
          <p className="font-semibold">{contactLinks.whatsappDisplay}</p>
          <p className="mt-4 text-sm text-muted-foreground">E-mail</p>
          <p className="font-semibold">{contactLinks.email}</p>
          <p className="mt-4 text-sm text-muted-foreground">Redes</p>
          <p className="font-semibold">{contactLinks.handle} / @uwolfz</p>
        </div>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer id="direitos" className="border-t border-border bg-blue-deep px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-3">
          <img src={images.logo} alt="Logo do Wolfz" className="h-10 w-10 rounded-md object-contain" />
          <span className="font-display text-lg font-bold">WOLFZ</span>
        </div>
        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          <a href={contactLinks.socials.youtube} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-cyan">YouTube</a>
          <a href={contactLinks.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-cyan">Instagram</a>
          <a href={contactLinks.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-cyan">X / Twitter</a>
          <a href={contactLinks.socials.tiktok} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-cyan">TikTok</a>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">
          <p className="font-semibold text-foreground">Direitos reservados</p>
          <p className="mt-2">© 2026 Wolfz / Iago Matheus. Todos os direitos reservados.</p>
          <p className="mt-2 max-w-3xl">
            Todo o conteúdo deste site, incluindo imagens, textos, identidade, vídeos, materiais
            comerciais e informações profissionais de Wolfz / Iago Matheus, é protegido por direitos
            autorais. O uso, reprodução ou distribuição sem autorização prévia não é permitido.
          </p>
          <p className="mt-3">
            Contato para uso de imagem, imprensa ou propostas: {contactLinks.email} · {contactLinks.whatsappDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}