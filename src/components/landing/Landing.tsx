import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  CreditCard,
  FileText,
  Mail,
  ShieldCheck,
  Smartphone,
  Star,
  X,
} from "lucide-react";

import { installAdOriginForwarding } from "@/lib/ad-origin";
import { trackInitiateCheckout, trackViewContent } from "@/lib/meta-pixel";
import {
  accessSteps,
  audience,
  bonuses,
  faqs,
  images,
  methodSteps,
  modules,
  pains,
  plans,
  sheets,
  testimonials,
  topics,
  type Plan,
} from "@/lib/atlas-content";
import { cn } from "@/lib/utils";

const OFFER = "#plano-pro";

const ctaBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-center text-base font-bold tracking-wide focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function OfferCta({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <a href={OFFER} className={cn(ctaBase, "btn-gold", className)}>
      {children}
      <ArrowRight className="size-5 shrink-0" aria-hidden />
    </a>
  );
}

function BuyButton({
  plan,
  children,
  className,
}: {
  plan: Plan;
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <a
      href={plan.checkoutUrl}
      data-ic-value={plan.value.toFixed(2)}
      data-ic-name={plan.trackingName}
      onClick={() =>
        trackInitiateCheckout({
          id: plan.contentId,
          name: plan.trackingName,
          value: plan.value,
        })
      }
      className={cn(ctaBase, "w-full", className)}
    >
      {children}
    </a>
  );
}

function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-block text-xs font-semibold uppercase tracking-[0.22em]",
        onDark ? "text-gold" : "text-lilac",
      )}
    >
      {children}
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  sub,
  onDark = false,
}: {
  eyebrow: string;
  title: string;
  sub?: string | undefined;
  onDark?: boolean;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>
      <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-balance sm:text-5xl">
        {title}
      </h2>
      {sub ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed text-pretty sm:text-lg",
            onDark ? "text-night-muted" : "text-muted-foreground",
          )}
        >
          {sub}
        </p>
      ) : null}
    </div>
  );
}

function CheckItem({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className={cn(
          "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
          onDark ? "bg-gold text-gold-foreground" : "bg-primary text-primary-foreground",
        )}
      >
        <Check className="size-3.5" strokeWidth={3} aria-hidden />
      </span>
      <span className="min-w-0">{children}</span>
    </li>
  );
}

const trustItems = [
  { icon: CreditCard, label: "Pagamento único" },
  { icon: Mail, label: "Acesso por e-mail" },
  { icon: ShieldCheck, label: "Garantia de 7 dias" },
];

function TrustRow({ className }: { className?: string | undefined }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-2 text-sm", className)}>
      {trustItems.map(({ icon: Icon, label }) => (
        <li key={label} className="flex items-center gap-1.5">
          <Icon className="size-4 shrink-0 text-gold" aria-hidden />
          {label}
        </li>
      ))}
    </ul>
  );
}

function Stars() {
  return (
    <span className="flex gap-0.5 text-gold" role="img" aria-label="5 de 5 estrelas">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="size-4 fill-current" aria-hidden />
      ))}
    </span>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-night-border bg-night text-night-foreground">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#topo" className="min-w-0 truncate font-display text-xl font-semibold sm:text-2xl">
          Atlas Visual <span className="text-gold">de Mapas Astrais</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-night-muted lg:flex">
          <a href="#amostras" className="hover:text-night-foreground">
            Fichas
          </a>
          <a href="#modulos" className="hover:text-night-foreground">
            Módulos
          </a>
          <a href="#bonus" className="hover:text-night-foreground">
            Bônus
          </a>
          <a href="#duvidas" className="hover:text-night-foreground">
            Dúvidas
          </a>
        </nav>
        <a
          href={OFFER}
          className="btn-gold shrink-0 rounded-full px-4 py-2 text-sm font-bold sm:px-5 sm:py-2.5"
        >
          Quero o Atlas
        </a>
      </div>
    </header>
  );
}

function Hero({ heroRef }: { heroRef: React.RefObject<HTMLElement | null> }) {
  return (
    <section id="topo" ref={heroRef} className="bg-hero text-night-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-24 lg:pt-16">
        <div className="text-center lg:text-left">
          <Eyebrow onDark>120 fichas visuais de Astrologia Natal</Eyebrow>
          <h1 className="mt-4 font-display text-[2.6rem] font-semibold leading-[1.04] text-balance sm:text-6xl">
            Aprenda a interpretar mapas natais com{" "}
            <em className="text-gold not-italic">120 fichas visuais</em> e um método claro de 6
            passos
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-night-muted sm:text-lg lg:mx-0">
            Chega de estudar signos, planetas, casas e aspectos de forma isolada. Organize sua
            leitura com diagramas, exemplos e roteiros visuais que mostram o que observar, como
            relacionar os fatores e por onde começar.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <OfferCta className="w-full sm:w-auto">
              Quero meu Atlas Visual
            </OfferCta>
            <a
              href="#amostras"
              className={cn(
                ctaBase,
                "w-full border border-night-border font-semibold text-night-foreground hover:bg-night-foreground/10 sm:w-auto",
              )}
            >
              Ver as fichas por dentro
            </a>
          </div>
          <p className="mt-4 text-sm text-night-muted">
            A partir de <strong className="text-night-foreground">R$ {plans.essencial.price}</strong>{" "}
            · PDF para celular, tablet ou computador
          </p>
          <TrustRow className="mt-5 justify-center text-night-muted lg:justify-start" />
        </div>

        <img
          src={images.capa}
          alt="Atlas Visual de Mapas Astrais com quatro fichas de exemplo"
          width={1280}
          height={853}
          decoding="async"
          className="mx-auto w-full max-w-xl lg:max-w-none"
        />
      </div>

      <div className="border-t border-night-border">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 px-5 py-8 text-center sm:grid-cols-4">
          {[
            ["120", "fichas visuais em A4"],
            ["10", "módulos organizados"],
            ["6", "passos de leitura"],
            ["5", "bônus complementares"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="font-display text-4xl font-semibold text-gold sm:text-5xl">{value}</dt>
              <dd className="mt-1 text-sm text-night-muted">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function SheetLightbox({
  sheet,
  onClose,
}: {
  sheet: { title: string; src: string } | undefined;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (sheet && !dialog.open) dialog.showModal();
    if (!sheet && dialog.open) dialog.close();
  }, [sheet]);

  return (
    <dialog
      ref={ref}
      className="sheet-lightbox"
      aria-label={sheet?.title ?? "Ficha ampliada"}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {sheet ? (
        <>
          <p className="pr-8 font-display text-xl">{sheet.title}</p>
          <img
            src={sheet.src}
            alt={`Ficha: ${sheet.title}`}
            width={720}
            height={1018}
            decoding="async"
            className="mt-3 w-full rounded-lg"
          />
          <button type="button" className="mt-3 text-sm font-semibold underline" onClick={onClose}>
            Fechar
          </button>
        </>
      ) : null}
    </dialog>
  );
}

function Problem() {
  return (
    <section className="cv-auto px-5 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow>Soa familiar?</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-balance sm:text-5xl">
            Você conhece os significados, mas trava na hora de juntar tudo
          </h2>
          <ul className="mt-8 space-y-4">
            {pains.map((pain) => (
              <li
                key={pain}
                className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-card"
              >
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                  <X className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                <span className="min-w-0 leading-relaxed">{pain}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-night-gradient rounded-3xl p-7 text-night-foreground sm:p-10">
          <Eyebrow onDark>Método de Leitura em 6 Passos</Eyebrow>
          <h3 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Uma ordem clara para sair dos significados soltos e chegar à síntese
          </h3>
          <ol className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {methodSteps.map((step, index) => (
              <li key={step.name} className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gold font-display text-xl font-semibold text-gold">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold">{step.name}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-night-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Samples() {
  const [open, setOpen] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const current = open === null ? undefined : sheets[open];
  const visibleSheets = showAll ? sheets : sheets.slice(0, 3);

  return (
    <section id="amostras" className="cv-auto bg-secondary py-16 sm:py-24">
      <div className="px-5">
        <SectionHeading
          eyebrow="Prévia do Atlas"
          title="Veja como os 120 mapas visuais organizam o estudo da Astrologia"
          sub="Explicações visuais, comparações, exemplos e checklists. Cada ficha aborda um tema para que você estude por etapas e revise quando precisar."
        />
      </div>

      <ul
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:gap-6 lg:px-[max(1.25rem,calc((100vw-72rem)/2))]"
        aria-label="Fichas de exemplo"
        onScroll={() => setShowAll(true)}
      >
        {visibleSheets.map((sheet, index) => (
          <li key={sheet.src} className="w-56 shrink-0 snap-start sm:w-64">
            <button
              type="button"
              onClick={() => setOpen(index)}
              className="block w-full overflow-hidden rounded-xl shadow-card transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <img
                src={sheet.src}
                alt={`Ficha: ${sheet.title}`}
                width={900}
                height={1272}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                className="aspect-[900/1272] w-full object-cover"
              />
            </button>
            <p className="mt-3 text-sm font-medium leading-snug">{sheet.title}</p>
          </li>
        ))}
      </ul>
      <p className="mt-2 px-5 text-center text-sm text-muted-foreground">
        Arraste para o lado e toque em uma ficha para ampliar.
      </p>

      <div className="mt-8 flex justify-center px-5">
        <OfferCta className="w-full sm:w-auto">Quero as 120 fichas</OfferCta>
      </div>

      <SheetLightbox sheet={current} onClose={() => setOpen(null)} />
    </section>
  );
}

function Modules() {
  return (
    <section id="modulos" className="cv-auto px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Conteúdo completo"
          title="10 módulos, 120 fichas: do primeiro contato com a roda natal à síntese"
          sub="Fichas organizadas e um roteiro de seis passos para estudar cada fator, relacionar as informações e construir interpretações mais coerentes."
        />

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module, index) => (
            <li
              key={module.title}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-5xl font-semibold leading-none text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs font-semibold">
                  {module.count}
                </span>
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-lilac">
                {module.tag}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold leading-tight">
                {module.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{module.text}</p>
            </li>
          ))}
        </ol>

        <details className="group mx-auto mt-8 max-w-4xl rounded-2xl border border-border bg-card px-6 shadow-card">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-semibold [&::-webkit-details-marker]:hidden">
            Ver os 24 temas do roteiro de estudo
            <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <ul className="grid gap-x-8 gap-y-3 pb-2 text-sm sm:grid-cols-2">
            {topics.map((topic) => (
              <CheckItem key={topic}>{topic}</CheckItem>
            ))}
          </ul>
          <p className="mt-6 pb-5 text-xs leading-relaxed text-muted-foreground">
            Coleção organizada a partir de conceitos da astrologia ocidental tradicional e moderna.
            Referências históricas e técnicas para consulta: Tetrabiblos, de Cláudio Ptolomeu;
            Christian Astrology, de William Lilly; documentação Swiss Ephemeris e materiais
            técnicos da Astrodienst sobre sistemas de casas.
          </p>
        </details>
      </div>
    </section>
  );
}

function Audience() {
  return (
    <section className="cv-auto bg-secondary px-5 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <img
          src={images.apresentacao}
          alt="Apresentação do Atlas Visual com exemplos de mapas mentais de Astrologia"
          width={1280}
          height={948}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          className="w-full rounded-3xl shadow-card"
        />
        <div>
          <Eyebrow>Para quem é</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-balance sm:text-5xl">
            Pare de juntar significados soltos. Comece a organizar sua leitura.
          </h2>
          <ul className="mt-7 space-y-3.5 leading-relaxed">
            {audience.map((item) => (
              <CheckItem key={item}>{item}</CheckItem>
            ))}
          </ul>
          <OfferCta className="mt-8 w-full sm:w-auto">Quero estudar com o Atlas</OfferCta>
        </div>
      </div>
    </section>
  );
}

function Bonuses() {
  return (
    <section id="bonus" className="cv-auto px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="5 bônus no Plano Completo"
          title="Além das 120 fichas, receba 5 bônus para revisar, praticar e aplicar"
          sub="Cada bônus resolve uma dificuldade diferente do estudo: lembrar conceitos, manter uma rotina, praticar, acompanhar a evolução e explicar interpretações com clareza."
        />
        <ul className="mt-12 flex flex-wrap justify-center gap-5">
          {bonuses.map((bonus, index) => (
            <li
              key={bonus.title}
              className="flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)]"
            >
              <img
                src={bonus.image}
                alt={`Bônus ${bonus.title}`}
                width={800}
                height={743}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                className="aspect-[800/743] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lilac">
                  Bônus {index + 1}
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold">{bonus.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{bonus.text}</p>
                <p className="mt-4 border-t border-border pt-4 text-sm font-medium leading-relaxed">
                  {bonus.benefit}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="cv-auto bg-secondary px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Depoimentos"
          title="Quem já estuda com o Atlas Visual"
          sub="O que dizem estudantes e praticantes que usam as fichas para organizar os estudos e interpretar o mapa astral com mais facilidade."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((item) => (
            <li
              key={item.name}
              className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <div>
                <Stars />
                <blockquote className="mt-4 text-sm leading-relaxed">“{item.quote}”</blockquote>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {item.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{item.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{item.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Offer({ offerRef }: { offerRef: React.RefObject<HTMLElement | null> }) {
  const { completo, essencial } = plans;
  return (
    <section id="plano-pro" ref={offerRef} className="cv-auto bg-hero px-5 py-16 text-night-foreground sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          onDark
          eyebrow="Escolha seu acesso"
          title="Organize seu estudo de Astrologia Natal em um único atlas visual"
          sub="Pagamento único, sem mensalidade. Você recebe os arquivos em PDF e estuda no seu ritmo."
        />

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[1.2fr_1fr]">
          <article className="relative rounded-3xl border-2 border-gold bg-card p-7 text-card-foreground shadow-card sm:p-9">
            <span className="btn-gold absolute -top-4 left-7 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
              Recomendado · mais completo
            </span>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lilac">
                  {completo.name}
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold leading-tight">
                  {completo.title}
                </h3>
              </div>
              <img
                src={images.capa}
                alt=""
                width={1280}
                height={853}
                loading="lazy"
                decoding="async"
                className="w-28 shrink-0 sm:w-40"
              />
            </div>

            <p className="mt-5 flex items-baseline gap-2">
              <span className="text-lg font-semibold">R$</span>
              <span className="font-display text-7xl font-bold leading-none">{completo.price}</span>
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Pagamento único · menos de R$ 0,25 por ficha
            </p>
            <p className="mt-4 rounded-xl bg-secondary px-4 py-3 text-sm font-medium leading-relaxed">
              Por R$ 10 a mais que o Essencial, você leva os 5 bônus e o material completo.
            </p>

            <ul className="mt-6 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              {completo.features.map((feature) => (
                <CheckItem key={feature}>{feature}</CheckItem>
              ))}
            </ul>

            <BuyButton plan={completo} className="btn-gold mt-8 text-lg">
              Quero o Atlas completo + 5 bônus
            </BuyButton>
            <TrustRow className="mt-5 justify-center text-muted-foreground" />
          </article>

          <div className="space-y-6">
            <article className="rounded-3xl border border-night-border bg-night-foreground/5 p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                {essencial.name}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold">{essencial.title}</h3>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="text-base font-semibold">R$</span>
                <span className="font-display text-5xl font-bold leading-none">
                  {essencial.price}
                </span>
              </p>
              <p className="mt-2 text-sm text-night-muted">Pagamento único · sem os 5 bônus</p>
              <ul className="mt-5 space-y-3 text-sm">
                {essencial.features.map((feature) => (
                  <CheckItem key={feature} onDark>
                    {feature}
                  </CheckItem>
                ))}
              </ul>
              <BuyButton
                plan={essencial}
                className="mt-7 border border-night-foreground/40 font-semibold hover:bg-night-foreground/10"
              >
                Comprar só as fichas
              </BuyButton>
            </article>

            <article className="flex items-start gap-4 rounded-3xl border border-night-border bg-night-foreground/5 p-6">
              <img
                src={images.garantia}
                alt="Selo de garantia de 7 dias"
                width={133}
                height={129}
                loading="lazy"
                decoding="async"
                className="w-20 shrink-0"
              />
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-semibold">Garantia de 7 dias</h3>
                <p className="mt-2 text-sm leading-relaxed text-night-muted">
                  Conheça o material com tranquilidade. Se ele não corresponder ao que foi
                  apresentado nesta página, você pode solicitar reembolso dentro do prazo e das
                  condições informadas no checkout.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function AccessSteps() {
  return (
    <section className="cv-auto px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Acesso simples"
          title="Comece a estudar em poucos passos"
          sub="Do pagamento à primeira sessão de estudo, sem complicação."
        />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {accessSteps.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <span className="flex size-10 items-center justify-center rounded-full bg-primary font-display text-xl font-semibold text-primary-foreground">
                {index + 1}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold leading-tight">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="duvidas" className="cv-auto bg-secondary px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Perguntas frequentes"
          title="Tire suas dúvidas antes de começar"
        />
        <div className="mt-10 space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-2xl border border-border bg-card px-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-semibold [&::-webkit-details-marker]:hidden">
                {faq.q}
                <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="cv-auto bg-night-gradient px-5 py-16 text-center text-night-foreground sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-display text-4xl font-semibold leading-[1.08] text-balance sm:text-6xl">
          Seu próximo mapa natal pode ser lido com um <span className="text-gold">roteiro</span>,
          não no improviso
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-night-muted sm:text-lg">
          120 fichas visuais, 10 módulos, Método de Leitura em 6 Passos e 5 bônus por R${" "}
          {plans.completo.price} em pagamento único.
        </p>
        <OfferCta className="mt-8 w-full sm:w-auto">
          Quero meu Atlas Visual
        </OfferCta>
        <TrustRow className="mt-6 justify-center text-night-muted" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-night px-5 pb-28 pt-12 text-sm text-night-muted lg:pb-12">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold text-night-foreground">
            Atlas Visual de Mapas Astrais
          </p>
          <p className="mt-3 leading-relaxed">
            Material digital e educativo para o estudo da astrologia natal. Uso individual.
          </p>
        </div>
        <div>
          <p className="font-semibold text-night-foreground">Institucional</p>
          <ul className="mt-3 space-y-2 leading-relaxed">
            <li>Pagamento processado pelo checkout configurado para esta oferta.</li>
            <li>Garantia proposta de 7 dias, conforme condições do checkout.</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-night-foreground">Aviso importante</p>
          <p className="mt-3 leading-relaxed">
            O conteúdo apresenta conceitos da astrologia como sistema de interpretação simbólica.
            Não substitui avaliação, orientação ou atendimento de profissionais habilitados em
            áreas como saúde, psicologia, direito ou finanças. Não oferece previsões garantidas.
          </p>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-night-border pt-6 text-xs">
        © 2026 Atlas Visual de Mapas Astrais. Todos os direitos reservados.
      </p>
    </footer>
  );
}

function StickyBuyBar({ visible }: { visible: boolean }) {
  return (
    <div
      data-testid="sticky-buy-bar"
      aria-hidden={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-night-border bg-night px-4 py-3 text-night-foreground transition-transform duration-300 lg:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs text-night-muted">120 fichas + 5 bônus</p>
          <p className="font-display text-2xl font-bold leading-none">
            R$ {plans.completo.price}
          </p>
        </div>
        <a
          href={OFFER}
          tabIndex={visible ? 0 : -1}
          className="btn-gold shrink-0 rounded-full px-5 py-3 text-sm font-bold"
        >
          Quero o meu
        </a>
      </div>
    </div>
  );
}

export function Landing() {
  const heroRef = useRef<HTMLElement | null>(null);
  const offerRef = useRef<HTMLElement | null>(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [offerVisible, setOfferVisible] = useState(false);

  useEffect(() => installAdOriginForwarding(), []);

  useEffect(() => {
    trackViewContent({
      id: plans.completo.contentId,
      name: plans.completo.trackingName,
      value: plans.completo.value,
    });
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const offer = offerRef.current;
    if (!hero || !offer) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setHeroVisible(entry.isIntersecting);
        if (entry.target === offer) setOfferVisible(entry.isIntersecting);
      }
    });
    observer.observe(hero);
    observer.observe(offer);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <p className="bg-night px-4 py-2 text-center text-xs text-night-muted sm:text-sm">
        <FileText className="mr-1.5 inline size-4 text-gold" aria-hidden />
        Material digital em PDF
        <span className="mx-2 text-gold">•</span>
        <Smartphone className="mr-1.5 inline size-4 text-gold" aria-hidden />
        Estude no celular, tablet ou computador
      </p>
      <Header />
      <main>
        <Hero heroRef={heroRef} />
        <Problem />
        <Samples />
        <Modules />
        <Audience />
        <Bonuses />
        <Testimonials />
        <Offer offerRef={offerRef} />
        <AccessSteps />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyBuyBar visible={!heroVisible && !offerVisible} />
    </div>
  );
}
