import Image from "next/image";

const whatsappBase =
  "https://wa.me/5511981977177?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20aula%20experimental%20no%20Studio%20Malanconi";

const navItems = [
  ["Sobre", "#sobre"],
  ["Modalidades", "#modalidades"],
  ["Benefícios", "#beneficios"],
  ["Depoimentos", "#depoimentos"],
  ["Contato", "#localizacao"],
];

const modalities = [
  {
    title: "Pilates Clínico",
    text: "Indicado para reabilitação e alívio de dores. Exercícios terapêuticos guiados por fisioterapeutas para recuperar o movimento com segurança.",
    cta: "Agendar avaliação",
    icon: "plus",
    href: "https://wa.me/5511981977177?text=Ol%C3%A1!%20Tenho%20interesse%20no%20Pilates%20Cl%C3%ADnico%20e%20gostaria%20de%20agendar%20uma%20aula%20experimental",
  },
  {
    title: "Pilates Avançado",
    text: "Para quem busca evoluir: força, controle e desafios progressivos que levam o condicionamento e a consciência corporal a outro nível.",
    cta: "Agendar aula",
    icon: "spark",
    href: "https://wa.me/5511981977177?text=Ol%C3%A1!%20Tenho%20interesse%20no%20Pilates%20Avan%C3%A7ado%20e%20gostaria%20de%20agendar%20uma%20aula%20experimental",
  },
  {
    title: "Fisioterapia",
    text: "Tratamento individual para lesões, dores crônicas e pós-operatório, com acompanhamento próximo e cuidadoso do início ao fim da recuperação.",
    cta: "Agendar avaliação",
    icon: "pulse",
    href: "https://wa.me/5511981977177?text=Ol%C3%A1!%20Tenho%20interesse%20em%20Fisioterapia%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o",
  },
];

const benefits = [
  ["heart", "Menos dores", "Alívio nas costas, no pescoço e nas articulações."],
  ["posture", "Melhor postura", "Reequilíbrio corporal e consciência do movimento."],
  ["target", "Mais força e core", "Um centro estável, forte e protegido."],
  ["leaf", "Bem-estar", "Corpo leve, mente tranquila e mais energia."],
];

const testimonials = [
  [
    "Cheguei com dores na lombar e hoje me movimento sem medo. O cuidado da equipe faz toda a diferença.",
    "Ana Paula R.",
    "Pilates Clínico",
  ],
  [
    "Atenção individualizada de verdade. Em poucas semanas senti minha postura e disposição mudarem.",
    "Carlos M.",
    "Pilates Avançado",
  ],
  [
    "Ambiente acolhedor e profissionais que viram família. Recomendo de olhos fechados.",
    "Juliana S.",
    "Fisioterapia",
  ],
];

const sectionPad = "px-[clamp(20px,5vw,56px)] py-[clamp(72px,9vw,120px)]";
const heading =
  "font-serif font-semibold leading-[1.08] tracking-normal text-forest text-balance";
const reveal = "animate-reveal";
const delays = ["", "[animation-delay:70ms]", "[animation-delay:140ms]", "[animation-delay:190ms]"];

function cn(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function BrandMark({ className }: { className?: string }) {
  return (
    <svg className={className ?? "h-[30px] w-[30px]"} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <circle cx="100" cy="40" r="15" stroke="currentColor" strokeWidth="5" />
      <path
        d="M26 70 C60 53 140 53 175 62 C150 107 70 109 26 70 Z"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M23 128 L177 128 A77 62 0 0 1 23 128 Z" fill="currentColor" />
    </svg>
  );
}

function Icon({ name, className }: { name: string; className?: string }) {
  const common = {
    className: cn("h-6 w-6 shrink-0", className),
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "check":
      return (
        <svg {...common}>
          <path d="M5 12.5l4 4 10-10" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...common}>
          <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-5A8.5 8.5 0 1 1 21 11.5Z" />
        </svg>
      );
    case "pin":
      return (
        <svg {...common}>
          <path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11Z" />
          <circle cx="12" cy="10" r="2.6" />
        </svg>
      );
    case "people":
      return (
        <svg {...common}>
          <circle cx="9" cy="9" r="3" />
          <circle cx="16.5" cy="10" r="2.3" />
          <path d="M3.5 19c0-3 2.4-5 5.5-5 1.6 0 3 .5 4 1.4M14 19c.2-2 1.5-3.4 3.4-3.4 1.6 0 2.8.9 3.1 2.4" />
        </svg>
      );
    case "bench":
      return (
        <svg {...common}>
          <rect x="3.5" y="9" width="17" height="6.5" rx="2.2" />
          <path d="M7.5 15.5v3M16.5 15.5v3" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...common}>
          <path d="M6 18C6 11 11 6 18 6 18 13 13 18 6 18Z" />
          <path d="M6 18 14 10" />
        </svg>
      );
    case "plus":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3l1.9 6.1L20 11l-6.1 1.9L12 19l-1.9-6.1L4 11l6.1-1.9Z" />
        </svg>
      );
    case "pulse":
      return (
        <svg {...common}>
          <path d="M3 13h3.5l1.8-3.4 2.7 6.3 2-4.6 1.4 2.7H21" />
        </svg>
      );
    case "heart":
      return (
        <svg {...common}>
          <path d="M12 20S4 14.5 4 9.2A4.2 4.2 0 0 1 12 7 4.2 4.2 0 0 1 20 9.2C20 14.5 12 20 12 20Z" />
        </svg>
      );
    case "posture":
      return (
        <svg {...common}>
          <circle cx="12" cy="5" r="2.3" />
          <path d="M12 7.5v7M12 14.5l-3.2 4.5M12 14.5l3.2 4.5M8 11h8" />
        </svg>
      );
    case "target":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17" cy="7" r="1" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
  }
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="h-px w-6 bg-moss" />
      <p
        className={cn(
          "text-xs font-bold uppercase tracking-[0.22em]",
          light ? "text-moss" : "text-muted",
        )}
      >
        {children}
      </p>
    </div>
  );
}

function Button({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
}) {
  return (
    <a
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-6 py-3.5 text-[15.5px] font-bold leading-none transition md:w-auto",
        "max-sm:w-full",
        variant === "primary" && "bg-forest text-cream hover:bg-deep",
        variant === "secondary" && "border border-line-strong text-forest hover:bg-sage",
        variant === "light" && "bg-cream text-forest hover:-translate-y-0.5",
        className,
      )}
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <main id="top">
      <header className="sticky top-0 z-[60] border-b border-line bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-[clamp(20px,5vw,56px)] py-3.5">
          <a href="#top" className="flex items-center gap-3 text-moss" aria-label="Studio Malanconi">
            <BrandMark className="h-11 w-11 max-sm:h-9 max-sm:w-9" />
            <span className="font-serif text-[28px] font-semibold leading-none text-forest max-sm:text-[22px]">
              Studio Malanconi
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-[14.5px] font-medium text-copy md:flex" aria-label="Navegação principal">
            {navItems.map(([label, href]) => (
              <a className="transition hover:text-forest" key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>

          <Button className="max-sm:hidden" href={whatsappBase}>
            Agendar aula
          </Button>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-line bg-cream">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-forest/10" />
        <div className="pointer-events-none absolute right-[8vw] top-24 hidden text-moss/10 lg:block">
          <BrandMark className="h-40 w-40" />
        </div>

        <div className="mx-auto flex max-w-6xl items-center px-[clamp(20px,5vw,56px)] py-[clamp(56px,9vw,120px)] max-sm:w-full max-sm:px-5 max-sm:py-14 md:min-h-0">
          <div className={cn(reveal, "w-full max-w-[860px] max-sm:text-left")}>
            <div>
              <Eyebrow>Fisioterapia & Pilates · Guarulhos</Eyebrow>
            </div>
            <h1 className={cn(heading, "max-w-[13ch] text-[clamp(44px,7vw,92px)] leading-[0.98] max-sm:w-full max-sm:max-w-none max-sm:text-[clamp(36px,9.6vw,46px)] max-sm:leading-[1.08]")}>
              <span>Fisioterapia e Pilates para se mover melhor.</span>
            </h1>
            <p className="mt-7 max-w-[58ch] text-[clamp(17px,1.6vw,20px)] leading-[1.75] text-copy max-sm:mt-5 max-sm:w-full max-sm:max-w-none max-sm:text-[16.5px] max-sm:leading-7">
              <span>
                Um cuidado clínico, individualizado e acolhedor para aliviar dores,
                recuperar função e construir força com consciência corporal.
              </span>
            </p>

            <div className="mt-9 flex flex-wrap gap-3 max-sm:mt-7 max-sm:w-full max-sm:justify-start">
              <Button href={whatsappBase}>
                <Icon name="whatsapp" className="h-[18px] w-[18px]" />
                Agendar aula experimental
              </Button>
              <Button className="max-sm:hidden" href="#modalidades" variant="secondary">
                Ver modalidades
              </Button>
            </div>

            <div className="mt-10 grid max-w-2xl grid-cols-3 border-y border-line max-sm:hidden">
              {[
                ["01", "Avaliação antes de começar"],
                ["02", "Plano sob medida"],
                ["03", "Turmas reduzidas"],
              ].map(([number, text]) => (
                <div className="border-r border-line py-5 pr-5 last:border-r-0 max-sm:px-2 max-sm:py-4" key={number}>
                  <span className="block font-serif text-3xl font-semibold leading-none text-moss max-sm:text-2xl">{number}</span>
                  <p className="mt-2 text-sm font-semibold leading-5 text-strong max-sm:text-[12.5px] max-sm:leading-4">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white" aria-label="Diferenciais">
        <div className="mx-auto grid max-w-6xl grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))]">
          {[
            ["pin", "Avaliação", "fisioterapêutica"],
            ["bench", "Equipamentos", "completos"],
            ["people", "Turmas", "reduzidas"],
            ["leaf", "Ambiente", "acolhedor"],
          ].map(([icon, first, second]) => (
            <div className="flex items-center gap-3.5 border-r border-line px-[clamp(20px,4vw,40px)] py-6 last:border-r-0 max-sm:border-b max-sm:border-r-0" key={first}>
              <Icon name={icon} className="text-moss" />
              <span className="text-[14.5px] font-bold leading-[1.3] text-strong">
                {first}
                <br />
                {second}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section id="sobre" className={cn(sectionPad, "mx-auto grid max-w-6xl grid-cols-[repeat(auto-fit,minmax(min(100%,330px),1fr))] items-center gap-[clamp(40px,5vw,72px)]")}>
        <div className={cn(reveal, "relative min-h-[520px] overflow-hidden rounded-[14px] border border-line max-md:min-h-[420px] max-sm:min-h-[360px]")}>
          <Image
            className="object-cover"
            src="/studio.png"
            alt="Equipamentos de Pilates no Studio Malanconi"
            fill
            loading="eager"
            sizes="(max-width: 820px) 100vw, 48vw"
          />
        </div>
        <div className={cn(reveal, delays[1])}>
          <Eyebrow>Sobre o studio</Eyebrow>
          <h2 className={cn(heading, "text-[clamp(30px,4.2vw,46px)]")}>
            Onde a fisioterapia encontra o Pilates
          </h2>
          <p className="mt-5 max-w-[50ch] text-[clamp(16px,1.5vw,17.5px)] leading-[1.7] text-copy">
            Unimos o olhar clínico da fisioterapia à inteligência do Pilates para construir
            um plano individualizado para cada corpo. Cada movimento tem propósito: aliviar
            dores, devolver função e cuidar de você por inteiro, com tempo, atenção e
            acolhimento.
          </p>
          <div className="mt-7">
            {[
              "Avaliação fisioterapêutica antes de começar",
              "Plano de treino individualizado para cada objetivo",
              "Equipamentos completos: Reformer, Cadillac, Chair e Barrel",
              "Turmas reduzidas com atenção personalizada",
            ].map((item, index, arr) => (
              <span
                className={cn(
                  "flex items-start gap-3.5 border-t border-line py-4 text-[15.5px] font-medium leading-[1.45] text-strong",
                  index === arr.length - 1 && "border-b",
                )}
                key={item}
              >
                <Icon name="check" className="mt-0.5 h-[18px] w-[18px] text-moss" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="modalidades" className={cn(sectionPad, "border-y border-line bg-white")}>
        <div className="mx-auto max-w-6xl">
          <div className={cn(reveal, "mb-[clamp(40px,4vw,56px)] max-w-2xl")}>
            <Eyebrow>Modalidades</Eyebrow>
            <h2 className={cn(heading, "text-[clamp(30px,4.2vw,46px)]")}>
              Um caminho para cada fase do seu corpo
            </h2>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,290px),1fr))] gap-5">
            {modalities.map((item, index) => (
              <article className={cn(reveal, delays[index], "flex flex-col rounded-[14px] border border-line bg-panel p-8")} key={item.title}>
                <span className="flex h-12 w-12 items-center justify-center rounded-[10px] border border-line-strong text-forest">
                  <Icon name={item.icon} />
                </span>
                <h3 className="mt-5 font-serif text-[25px] font-semibold text-forest">{item.title}</h3>
                <p className="my-3 flex-1 text-[15px] leading-[1.65] text-copy">{item.text}</p>
                <a className="mt-3 inline-flex items-center gap-2 border-t border-line pt-4 text-sm font-bold text-forest transition-[gap] hover:gap-3" href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.cta}
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="beneficios" className={cn(sectionPad, "mx-auto max-w-6xl")}>
        <div className={cn(reveal, "mb-[clamp(40px,4vw,56px)] max-w-2xl")}>
          <Eyebrow>Benefícios</Eyebrow>
          <h2 className={cn(heading, "text-[clamp(30px,4.2vw,46px)]")}>
            O que o cuidado constante faz por você
          </h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))]">
          {benefits.map(([icon, title, text], index) => (
            <article className={cn(reveal, delays[index], "border-t-2 border-forest px-[clamp(22px,3vw,34px)] py-7 first:pl-0 last:pr-0 max-md:px-0")} key={title}>
              <Icon name={icon} className="mb-4 h-[26px] w-[26px] text-moss" />
              <h3 className="font-serif text-[22px] font-semibold text-forest">{title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-copy">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="depoimentos" className={cn(sectionPad, "bg-forest")}>
        <div className="mx-auto max-w-6xl">
          <div className={cn(reveal, "mb-[clamp(40px,4vw,56px)] max-w-2xl")}>
            <Eyebrow light>Depoimentos</Eyebrow>
            <h2 className={cn(heading, "text-[clamp(30px,4.2vw,46px)] text-cream")}>
              Histórias de quem voltou a se mover
            </h2>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-5">
            {testimonials.map(([text, author, service], index) => (
              <article className={cn(reveal, delays[index], "rounded-[14px] border border-cream/20 p-8")} key={author}>
                <span className="text-[15px] tracking-[2px] text-gold" aria-label="5 estrelas">
                  ★★★★★
                </span>
                <p className="mt-4 text-[17px] leading-[1.6] text-cream-soft">“{text}”</p>
                <strong className="mt-5 block text-sm text-sage-text">
                  {author} <em className="font-normal not-italic text-muted">· {service}</em>
                </strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-deep px-[clamp(20px,5vw,56px)] py-[clamp(64px,8vw,104px)]">
        <div className={cn(reveal, "mx-auto max-w-[760px] text-center")}>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-moss">Aula experimental</p>
          <h2 className={cn(heading, "mx-auto mt-4 max-w-[16ch] text-[clamp(30px,4.6vw,50px)] text-cream")}>
            Sua primeira aula é por nossa conta.
          </h2>
          <p className="mx-auto mt-4 max-w-[42ch] text-[clamp(16px,1.6vw,18px)] leading-[1.65] text-cream-muted">
            Agende uma aula experimental e sinta na prática o cuidado do Studio Malanconi.
            Sem compromisso, só o seu corpo em primeiro lugar.
          </p>
          <Button className="mt-7" href={whatsappBase} variant="light">
            <Icon name="whatsapp" className="h-[19px] w-[19px]" />
            Agendar pelo WhatsApp
          </Button>
        </div>
      </section>

      <section id="localizacao" className={cn(sectionPad, "mx-auto grid max-w-6xl grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] items-center gap-[clamp(36px,4vw,64px)]")}>
        <div className={reveal}>
          <Eyebrow>Onde estamos</Eyebrow>
          <h2 className={cn(heading, "text-[clamp(30px,4.2vw,44px)]")}>
            Venha nos visitar em Guarulhos
          </h2>
          <div className="mt-7">
            <a className="flex items-start gap-4 border-t border-line py-4" href="https://www.google.com/maps/search/?api=1&query=R.+Sd.+Arl%C3%ADndo+Sardanha+32+Jardim+Guarulhos+Guarulhos+SP" target="_blank" rel="noopener noreferrer">
              <Icon name="pin" className="mt-px h-[22px] w-[22px] text-moss" />
              <span className="text-[15.5px] font-bold leading-6 text-strong">
                R. Sd. Arlíndo Sardanha, 32 - sala 16
                <small className="block text-[15.5px] font-normal text-copy">
                  Jardim Guarulhos, Guarulhos - SP
                </small>
              </span>
            </a>
            <a className="flex items-center gap-4 border-t border-line py-4" href={whatsappBase} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" className="h-[22px] w-[22px] text-moss" />
              <span className="text-[15.5px] font-bold text-strong">(11) 98197-7177</span>
            </a>
            <a className="flex items-center gap-4 border-y border-line py-4" href="https://instagram.com/studiomalanconi" target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" className="h-[22px] w-[22px] text-moss" />
              <span className="text-[15.5px] font-bold text-strong">@studiomalanconi</span>
            </a>
          </div>
        </div>
        <div className={cn(reveal, delays[1], "relative aspect-square overflow-hidden rounded-[14px] border border-line bg-sage")}>
          <iframe
            className="absolute inset-0 h-full w-full"
            title="Mapa com a localização do Studio Malanconi em Guarulhos"
            src="https://www.google.com/maps?q=R.%20Sd.%20Arl%C3%ADndo%20Sardanha%2C%2032%20-%20sala%2016%2C%20Jardim%20Guarulhos%2C%20Guarulhos%20-%20SP&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      <footer className="bg-deep px-[clamp(20px,5vw,56px)] pb-7 pt-[clamp(52px,6vw,76px)] text-cream-muted">
        <div className="mx-auto grid max-w-6xl grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-9">
          <div>
            <a href="#top" className="flex items-center gap-3 text-moss">
              <BrandMark className="h-7 w-7" />
              <span className="font-serif text-[21px] font-semibold text-cream">Studio Malanconi</span>
            </a>
            <p className="mt-4 max-w-[300px] text-[14.5px] leading-[1.65] text-sage-text">
              Fisioterapia e Pilates Clínico & Avançado em Guarulhos. Movimento,
              cuidado e qualidade de vida para toda a família.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-moss">Navegação</h4>
            <nav className="grid gap-2.5 text-[14.5px]">
              {navItems.slice(0, 4).map(([label, href]) => (
                <a className="transition hover:text-cream" key={href} href={href}>
                  {label}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-moss">Contato</h4>
            <nav className="grid gap-2.5 text-[14.5px]">
              <a className="transition hover:text-cream" href={whatsappBase} target="_blank" rel="noopener noreferrer">
                (11) 98197-7177
              </a>
              <a className="transition hover:text-cream" href="https://instagram.com/studiomalanconi" target="_blank" rel="noopener noreferrer">
                @studiomalanconi
              </a>
              <span className="leading-6 text-sage-text">
                R. Sd. Arlíndo Sardanha, 32 - sala 16, Jardim Guarulhos, Guarulhos - SP
              </span>
            </nav>
          </div>
        </div>
        <div className="mx-auto mt-9 flex max-w-6xl flex-wrap justify-between gap-2.5 border-t border-cream/15 pt-5 text-[13px] text-muted">
          <span>© 2026 Studio Malanconi · Todos os direitos reservados</span>
          <span>Feito com cuidado</span>
        </div>
      </footer>

      <a className="fixed bottom-5 right-5 z-80 flex h-14 w-14 items-center justify-center rounded-full bg-forest text-cream transition hover:scale-105 animate-wa-pulse max-sm:bottom-4 max-sm:right-4" href={whatsappBase} target="_blank" rel="noopener noreferrer" aria-label="Agendar pelo WhatsApp">
        <Icon name="whatsapp" className="h-[26px] w-[26px]" />
      </a>
    </main>
  );
}
