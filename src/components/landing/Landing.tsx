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
  proofShots,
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
  highlighted = false,
}: {
  plan: Plan;
  children: ReactNode;
  className?: string | undefined;
  highlighted?: boolean;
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
      className={cn(ctaBase, "relative w-full overflow-hidden", className)}
    >
      {highlighted ? <span className="offer-shine" aria-hidden /> : null}
      <span className="relative">{children}</span>
      <ArrowRight
        className={cn("relative size-5 shrink-0", highlighted && "offer-nudge")}
        aria-hidden
      />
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

function OfferSpark() {
  return (
    <svg className="offer-spark size-3.5 shrink-0" viewBox="0 0 16 16" aria-hidden>
      <path fill="currentColor" d="M8 .6 9.1 6.2 14.6 8 9.1 9.8 8 15.4 6.9 9.8 1.4 8 6.9 6.2Z" />
    </svg>
  );
}

function OfferCheck({ delay = 0, onDark = false }: { delay?: number; onDark?: boolean }) {
  return (
    <span
      className={cn(
        "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
        onDark ? "bg-gold text-gold-foreground" : "bg-primary text-primary-foreground",
      )}
    >
      <svg className="offer-check size-3.5" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path
          d="M3.5 8.5 6.5 11.5 12.5 4.5"
          pathLength="1"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ animationDelay: `${delay}ms` }}
        />
      </svg>
    </span>
  );
}

const completoHighlights = ["120 fichas visuais", "10 módulos", "5 bônus inclusos"] as const;

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-night-border bg-night text-night-foreground"></header>
  );
}

function Hero({ heroRef }: { heroRef: React.RefObject<HTMLElement | null> }) {
  return (
    <section id="topo" ref={heroRef} className="bg-hero text-night-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-24 lg:pt-16">
        <div className="text-center lg:text-left">
          <h1 className="m-4 font-display text-[2.1rem] font-semibold leading-[1.04] text-balance sm:text-2xl">
            Veja nas fichas como{" "}
            <em className="text-gold not-italic">planeta, signo, casa e aspectos</em> viram uma
            leitura.
          </h1>
          <img
            src={images.capa}
            alt="Fichas do Atlas Visual de Mapas Astrais em leque"
            width={840}
            height={512}
            decoding="async"
            className="mx-auto w-full max-w-xl lg:max-w-none"
          />
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-night-muted sm:text-lg lg:mx-0">
            Chega de estudar signos, planetas, casas e aspectos de forma isolada. Organize sua
            leitura com diagramas, exemplos e roteiros visuais que mostram o que observar, como
            relacionar os fatores e por onde começar.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <OfferCta className="w-full sm:w-auto">Quero meu Atlas Visual</OfferCta>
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
            A partir de{" "}
            <strong className="text-night-foreground">R$ {plans.essencial.price}</strong> · Material
            digital para celular, tablet ou computador
          </p>
          <TrustRow className="mt-5 justify-center text-night-muted lg:justify-start" />
        </div>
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
          <h2 className="mt-3 font-display text-center text-4xl font-semibold leading-[1.08] text-balance sm:text-5xl">
            Você trava na hora de juntar tudo?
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

function SheetRow({
  items,
  reverse = false,
  onOpen,
}: {
  items: typeof sheets;
  reverse?: boolean;
  onOpen: (sheet: (typeof sheets)[number]) => void;
}) {
  return (
    <div className="marquee-viewport overflow-hidden">
      <ul
        className={cn("flex w-max", reverse ? "marquee-right" : "marquee-left")}
        aria-label={
          reverse ? "Fichas de exemplo, faixa inferior" : "Fichas de exemplo, faixa superior"
        }
      >
        {[0, 1].map((copy) => (
          <li
            key={copy}
            className={cn("flex shrink-0 gap-4 pr-4", copy === 1 && "marquee-clone")}
            aria-hidden={copy === 1}
          >
            {items.map((sheet) => (
              <div key={sheet.src} className="w-52 shrink-0 sm:w-60">
                <button
                  type="button"
                  onClick={() => onOpen(sheet)}
                  tabIndex={copy === 1 ? -1 : 0}
                  className="block w-full overflow-hidden rounded-xl shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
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
              </div>
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Samples() {
  const [open, setOpen] = useState<(typeof sheets)[number] | null>(null);
  const topRow = sheets.filter((_, index) => index % 2 === 0);
  const bottomRow = sheets.filter((_, index) => index % 2 === 1);

  return (
    <section id="amostras" className="cv-auto bg-secondary py-16 sm:py-24">
      <div className="px-5">
        <SectionHeading
          eyebrow="Prévia do Atlas"
          title="Veja como os 120 mapas visuais organizam o estudo da Astrologia"
          sub="Explicações 100% visuais. Cada ficha aborda um tema para que você estude por etapas e revise quando precisar."
        />
      </div>

      <div className="mt-10 space-y-6">
        <SheetRow items={topRow} onOpen={setOpen} />
        <SheetRow items={bottomRow} reverse onOpen={setOpen} />
      </div>
      <div className="mt-8 flex justify-center px-5">
        <OfferCta className="w-full sm:w-auto">Quero as 120 fichas</OfferCta>
      </div>

      <SheetLightbox sheet={open ?? undefined} onClose={() => setOpen(null)} />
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
            Christian Astrology, de William Lilly; documentação Swiss Ephemeris e materiais técnicos
            da Astrodienst sobre sistemas de casas.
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
          alt="Atlas Visual de Mapas Astrais: fichas que organizam planeta, signo, casa e aspectos"
          width={800}
          height={450}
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
    <section id="bonus" className="cv-auto overflow-hidden py-16 sm:py-24">
      <div className="px-5">
        <SectionHeading
          eyebrow="5 bônus no Plano Completo"
          title="Além das 120 fichas, receba 5 bônus para revisar, praticar e aplicar"
          sub="Inclusos no Plano Completo, junto com as 120 fichas."
        />
      </div>

      <div className="marquee-viewport mt-10 overflow-hidden">
        <ul className="marquee-slow flex w-max" aria-label="Bônus do Plano Completo">
          {[0, 1].map((copy) => (
            <li
              key={copy}
              className={cn("flex shrink-0 gap-4 pr-4", copy === 1 && "marquee-clone")}
              aria-hidden={copy === 1}
            >
              {bonuses.map((bonus, index) => (
                <article key={bonus.title} className="w-64 shrink-0 sm:w-72">
                  <div className="relative">
                    <img
                      src={bonus.image}
                      alt=""
                      width={640}
                      height={640}
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                      className="aspect-square w-full rounded-2xl object-cover shadow-card"
                    />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-foreground">
                      <svg viewBox="0 0 16 16" className="size-3" aria-hidden>
                        <path
                          fill="currentColor"
                          d="M8 .8 9.2 5.6 14 6.8 9.2 8 8 12.8 6.8 8 2 6.8 6.8 5.6Z"
                        />
                      </svg>
                      Bônus {index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold leading-tight">
                    {bonus.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-muted-foreground">
                    {bonus.text}
                  </p>
                </article>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="cv-auto overflow-hidden bg-secondary py-16 sm:py-24">
      <div className="px-5">
        <SectionHeading
          eyebrow="Depoimentos"
          title="Quem já estuda com o Atlas Visual"
        />
      </div>
      <div className="marquee-viewport mt-10 overflow-hidden">
        <ul className="marquee-proof flex w-max" aria-label="Depoimentos de quem comprou">
          {[0, 1].map((copy) => (
            <li
              key={copy}
              className={cn("flex shrink-0 items-start gap-3 pr-3", copy === 1 && "marquee-clone")}
              aria-hidden={copy === 1}
            >
              {proofShots.map((src) => (
                <img
                  key={src}
                  src={src}
                  alt="Depoimento de cliente no WhatsApp"
                  width={420}
                  height={912}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  draggable={false}
                  className="pointer-events-none h-[32rem] w-auto rounded-2xl shadow-card"
                />
              ))}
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
    <section
      id="plano-pro"
      ref={offerRef}
      className="cv-auto bg-hero px-5 py-16 text-night-foreground sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          onDark
          eyebrow="Escolha seu acesso"
          title="Organize seu estudo de Astrologia Natal em um único atlas visual"
          sub="Pagamento único, sem mensalidade. Você recebe os arquivos em PDF e estuda no seu ritmo."
        />

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-2">
          <article className="relative">
            <span className="btn-gold absolute -top-4 left-6 z-10 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
              <OfferSpark />
              Recomendado
            </span>
            <div className="overflow-hidden rounded-3xl border border-gold/80 bg-night shadow-card">
              <div className="offer-capa-glow flex justify-center px-6 pb-1 pt-4 sm:px-8 sm:pt-6">
                <img
                  src={images.capa}
                  alt="Fichas do Plano Completo"
                  width={840}
                  height={512}
                  loading="lazy"
                  decoding="async"
                  className="offer-capa-pulse h-56 w-auto max-w-[95%] object-contain sm:h-48"
                />
              </div>
              <div className="px-6 pb-6 pt-3 sm:px-8 sm:pb-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  {completo.name}
                </p>
                <p className="mt-3 flex items-baseline gap-2">
                  <span className="text-lg font-semibold">R$</span>
                  <span className="font-display text-6xl font-bold leading-none">
                    {completo.price}
                  </span>
                </p>
                <p className="mt-2 text-sm text-night-muted">
                  Pagamento único · menos de R$ 0,25 por ficha
                </p>
                <ul className="mt-5 space-y-2.5 text-sm">
                  {completoHighlights.map((item, index) => (
                    <li key={item} className="flex items-center gap-3">
                      <OfferCheck delay={index * 80} onDark />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-gold/30 pt-4 text-sm font-medium leading-relaxed text-gold">
                  Por R$ 10 a mais que o Essencial, os 5 bônus entram junto.
                </p>
                <BuyButton plan={completo} highlighted className="btn-gold mt-6">
                  Quero o plano completo
                </BuyButton>
              </div>
            </div>
          </article>

          <div className="space-y-6">
            <article className="relative overflow-hidden rounded-3xl border border-night-border bg-night-foreground/5 p-7">
              <svg
                className="pointer-events-none absolute -right-6 -top-8 size-28 text-gold/25"
                viewBox="0 0 80 80"
                fill="none"
                aria-hidden
              >
                <circle
                  cx="40"
                  cy="40"
                  r="28"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="2 6"
                />
                <circle cx="40" cy="12" r="2" fill="currentColor" />
              </svg>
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
                {essencial.features.map((feature, index) => (
                  <li key={feature} className="flex items-start gap-3">
                    <OfferCheck delay={index * 80} onDark />
                    <span className="min-w-0">{feature}</span>
                  </li>
                ))}
              </ul>
              <BuyButton
                plan={essencial}
                className="mt-7 border border-night-foreground/40 font-semibold hover:bg-night-foreground/10"
              >
                Comprar só as fichas
              </BuyButton>
            </article>

            <article className="overflow-hidden rounded-3xl border border-gold/70 bg-night p-6">
              <div className="flex items-center gap-4">
                <div className="offer-capa-pulse relative grid size-[4.5rem] shrink-0 place-items-center">
                  <svg viewBox="0 0 72 72" className="absolute inset-0 size-full text-gold" fill="none" aria-hidden>
                    <circle cx="36" cy="36" r="33" stroke="currentColor" strokeWidth="1" opacity="0.45" />
                    <path
                      d="M36 14 56 21.5V36c0 12-7.2 19-20 24.5C23.2 55 16 48 16 36V21.5Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                  </svg>
                  <span className="relative font-display text-3xl font-bold leading-none text-gold">7</span>
                </div>
                <h3 className="font-display text-2xl font-semibold leading-tight">
                  Garantia
                  <br />
                  de 7 dias
                </h3>
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                Você decide depois de ver
              </p>
              <p className="mt-4 text-sm leading-relaxed text-night-muted">
                Conheça o material com calma. Se ele não for o que esta página descreve, peça o
                reembolso dentro do prazo e das condições do checkout.
              </p>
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
            <li
              key={step.title}
              className="rounded-2xl border border-border bg-card p-5 shadow-card"
            >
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
        <SectionHeading eyebrow="Perguntas frequentes" title="Tire suas dúvidas antes de começar" />
        <div className="mt-10 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.q} className="group rounded-2xl border border-border bg-card px-5">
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
        <OfferCta className="mt-8 w-full sm:w-auto">Quero meu Atlas Visual</OfferCta>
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
            Não substitui avaliação, orientação ou atendimento de profissionais habilitados em áreas
            como saúde, psicologia, direito ou finanças. Não oferece previsões garantidas.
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
          <p className="font-display text-2xl font-bold leading-none">R$ {plans.completo.price}</p>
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
