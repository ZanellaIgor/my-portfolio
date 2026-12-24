import type { Metadata } from 'next';
import type React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Ban,
  CheckCheck,
  Inbox,
  ListChecks,
  Play,
  Send,
  ShieldCheck,
  Undo2,
  UserX,
  WifiOff,
} from 'lucide-react';
import { mandalista, mandalistaPlayUrl } from '@/data/mandalista';
import { profile } from '@/data/profile';

const pageUrl = `${profile.urls.site}${mandalista.path}`;

export const metadata: Metadata = {
  title: `${mandalista.name}: Lista de Compras para Android`,
  description: mandalista.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: `${mandalista.name}: Lista de Compras`,
    description: mandalista.tagline,
    url: pageUrl,
    siteName: mandalista.name,
    locale: 'pt_BR',
    type: 'website',
    images: [{ url: `${profile.urls.site}/mandalista.png`, width: 1024, height: 500, alt: mandalista.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${mandalista.name}: Lista de Compras`,
    description: mandalista.tagline,
    images: [`${profile.urls.site}/mandalista.png`],
  },
};

/** Verde do app; no tema escuro um tom mais claro para manter o contraste (WCAG AA). */
const brandText = 'text-[#17753F] dark:text-[#5BD08A]';
const brandSoftBg = 'bg-[#17753F]/10 dark:bg-[#5BD08A]/10';

const features = [
  {
    icon: Send,
    title: 'Mande por qualquer app',
    text: 'Toque em Mandar e escolha WhatsApp, Telegram, SMS ou e-mail. A lista chega como uma mensagem fácil de ler, mesmo para quem não tem o app.',
  },
  {
    icon: Inbox,
    title: 'Receba pronta',
    text: 'Toque no link da mensagem e a lista abre no MandaLista, pronta para riscar. Mandaram de volta? A sua é atualizada, sem duplicar.',
  },
  {
    icon: ListChecks,
    title: 'Feito para o mercado',
    text: 'Vários itens de uma vez ("arroz, feijão, leite"), sugestões com um toque e barra de progresso. O item riscado desce para "No carrinho".',
  },
  {
    icon: Undo2,
    title: 'Errou? Desfaz',
    text: 'Removeu um item ou apagou uma lista sem querer? Um toque em Desfazer e tudo volta como estava.',
  },
];

const privacy = [
  { icon: UserX, label: 'Sem cadastro' },
  { icon: WifiOff, label: 'Sem internet' },
  { icon: Ban, label: 'Sem anúncios' },
  { icon: ShieldCheck, label: 'Dados só no aparelho' },
];

const steps = [
  { title: 'Monte', text: 'Digite os itens ou toque nas sugestões.' },
  { title: 'Mande', text: 'Toque em Mandar e escolha o WhatsApp de quem vai ao mercado.' },
  { title: 'Risque', text: 'Quem recebe toca no link, a lista abre no MandaLista e é só ir riscando. Para mostrar o que já comprou, é só mandar de volta.' },
];

/** Moldura de celular para as capturas de tela. */
function Phone({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div
      className={`relative rounded-[2.6rem] bg-neutral-900 p-[10px] shadow-2xl ring-1 ring-black/10 dark:ring-white/10 ${className}`}
    >
      <div className="absolute left-1/2 top-[18px] z-10 h-[6px] w-16 -translate-x-1/2 rounded-full bg-neutral-800" aria-hidden />
      <Image
        src={src}
        alt={alt}
        width={375}
        height={812}
        priority
        sizes="(min-width: 1024px) 260px, 60vw"
        className="h-auto w-full rounded-[2rem]"
      />
    </div>
  );
}

/** Mensagem como ela chega no WhatsApp: o formato real que o app gera ao mandar a lista. */
function ChatBubble({ className = '' }: { className?: string }) {
  const lines: [string, boolean][] = [
    ['Feijão', false],
    ['Café', false],
    ['Pão de forma', false],
    ['Arroz 5kg', true],
    ['Leite (6 caixas)', true],
  ];
  return (
    <figure
      aria-label="Exemplo da mensagem com a lista, como chega no WhatsApp"
      className={`w-60 rounded-2xl rounded-tr-sm bg-[#D9FDD3] p-3 text-[13px] leading-snug text-neutral-900 shadow-xl dark:bg-[#144D37] dark:text-neutral-50 ${className}`}
    >
      <p className="font-bold">🛒 Mercado do sábado</p>
      <ul className="mt-1.5 space-y-0.5">
        {lines.map(([item, done]) => (
          <li key={item}>
            {done ? '✅' : '⬜'} {item}
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[11px] opacity-70">
        Abrir no MandaLista:{' '}
        <span className="break-all text-sky-700 underline dark:text-sky-300">
          https://igorzanelladev.com.br/mandalista/abrir#1TWVy…
        </span>
      </p>
      <p className="mt-1 flex items-center justify-end gap-1 text-[10px] opacity-60">
        18:42 <CheckCheck className="h-3.5 w-3.5 text-sky-500" aria-hidden />
      </p>
    </figure>
  );
}

function PlayCta({ size = 'lg' }: { size?: 'lg' | 'md' }) {
  const base = `inline-flex items-center gap-3 rounded-xl font-semibold transition ${
    size === 'lg' ? 'h-14 px-6 text-base' : 'h-12 px-5 text-sm'
  }`;
  if (mandalista.released) {
    return (
      <a
        href={mandalistaPlayUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} bg-neutral-900 text-white shadow-lg hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200`}
      >
        <Play className="h-5 w-5 fill-current" aria-hidden />
        <span className="flex flex-col text-left leading-tight">
          <span className="text-[11px] font-normal opacity-80">Disponível no</span>
          Google Play
        </span>
      </a>
    );
  }
  return (
    <p className={`${base} bg-neutral-900/5 text-foreground ring-1 ring-inset ring-border dark:bg-white/5`}>
      <Play className={`h-5 w-5 fill-current ${brandText}`} aria-hidden />
      <span className="flex flex-col leading-tight">
        <span className="text-[11px] font-normal text-muted-foreground">Em breve no</span>
        Google Play
      </span>
    </p>
  );
}

export default function MandaListaPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_85%_10%,rgba(23,117,63,0.16),transparent_60%),radial-gradient(40rem_25rem_at_0%_100%,rgba(23,117,63,0.08),transparent_60%)] dark:bg-[radial-gradient(60rem_30rem_at_85%_10%,rgba(91,208,138,0.14),transparent_60%),radial-gradient(40rem_25rem_at_0%_100%,rgba(91,208,138,0.06),transparent_60%)]"
        />
        <div className="container relative grid max-w-6xl items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.05fr_1fr]">
          <div className="space-y-7 text-center lg:text-left">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${brandSoftBg} ${brandText}`}
            >
              <Image src="/mandalista-icon.png" alt="" width={20} height={20} className="rounded-[6px]" />
              Lista de compras para Android
            </span>
            <h1 className="font-heading text-[clamp(2.4rem,5vw+1rem,4rem)] font-extrabold leading-[1.05] tracking-tight text-balance">
              A lista do mercado que você{' '}
              <span className={brandText}>manda no WhatsApp</span> e recebe pronta.
            </h1>
            <p className="mx-auto max-w-xl text-lg text-muted-foreground text-pretty lg:mx-0">
              Monte a lista em segundos, mande para quem vai às compras e risque cada item que for para o
              carrinho. Sem cadastro, sem nuvem e sem anúncios.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <PlayCta />
              <a
                href="#como-funciona"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Ver como funciona <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-md justify-center lg:max-w-none">
            <Phone
              src="/mandalista-listas.jpg"
              alt="Tela Minhas listas, com três listas e o progresso de cada uma"
              className="absolute left-0 top-10 hidden w-[200px] -rotate-6 opacity-95 sm:block lg:left-4"
            />
            <Phone
              src="/mandalista-lista.jpg"
              alt="Lista do mercado com itens a comprar e itens já no carrinho"
              className="relative z-10 w-[230px] sm:ml-24 sm:w-[250px]"
            />
            <ChatBubble className="absolute -bottom-6 right-0 z-20 hidden rotate-2 sm:block lg:-right-4" />
          </div>
        </div>
      </section>

      {/* Faixa de privacidade */}
      <section aria-label="Privacidade" className="border-y border-border bg-muted/40">
        <ul className="container grid max-w-6xl grid-cols-2 gap-4 py-6 md:grid-cols-4">
          {privacy.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center justify-center gap-2.5 text-sm font-medium">
              <Icon className={`h-5 w-5 ${brandText}`} aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </section>

      {/* Recursos */}
      <section aria-labelledby="recursos" className="container max-w-6xl py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 id="recursos" className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Do grupo da família para o carrinho
          </h2>
          <p className="mt-3 text-muted-foreground">
            Tudo o que precisa para a compra do mês, e nada do que atrapalha.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card-interactive rounded-2xl border border-border bg-card p-7">
              <span className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl ${brandSoftBg}`}>
                <Icon className={`h-6 w-6 ${brandText}`} aria-hidden />
              </span>
              <h3 className="mb-2 font-heading text-lg font-semibold">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" aria-labelledby="como-funciona-titulo" className="scroll-mt-20 bg-muted/40 py-20">
        <div className="container grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 id="como-funciona-titulo" className="mb-10 font-heading text-3xl font-bold tracking-tight md:text-4xl">
              Como funciona
            </h2>
            <ol className="relative space-y-8 border-l-2 border-dashed border-border pl-8">
              {steps.map((step, i) => (
                <li key={step.title} className="relative">
                  <span
                    className="absolute -left-[3.05rem] flex h-9 w-9 items-center justify-center rounded-full bg-[#17753F] text-sm font-bold text-white ring-4 ring-background"
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <h3 className="font-heading text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex items-center justify-center gap-4">
            <ChatBubble className="hidden sm:block" />
            <ArrowRight className={`hidden h-8 w-8 shrink-0 sm:block ${brandText}`} aria-hidden />
            <Phone
              src="/mandalista-lista.jpg"
              alt="A mesma lista aberta no MandaLista, pronta para riscar"
              className="w-[220px]"
            />
          </div>
        </div>
      </section>

      {/* Chamada final */}
      <section className="container max-w-6xl py-20">
        <div className="relative overflow-hidden rounded-3xl bg-[#17753F] px-8 py-14 text-center text-white md:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl"
          />
          <Image
            src="/mandalista-icon.png"
            alt=""
            width={72}
            height={72}
            className="mx-auto mb-6 rounded-2xl shadow-lg ring-4 ring-white/20"
          />
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Chega de lista perdida no grupo.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">
            Grátis, sem anúncios e sem cadastro. Suas listas ficam só no seu aparelho.
          </p>
          <div className="mt-8 flex justify-center">
            {mandalista.released ? (
              <a
                href={mandalistaPlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center gap-3 rounded-xl bg-white px-6 font-semibold text-[#17753F] shadow-lg transition hover:bg-white/90"
              >
                <Play className="h-5 w-5 fill-current" aria-hidden />
                Baixar no Google Play
              </a>
            ) : (
              <p className="inline-flex h-12 items-center gap-2 rounded-xl bg-white/15 px-5 font-semibold ring-1 ring-inset ring-white/30">
                <Play className="h-4 w-4 fill-current" aria-hidden /> Em breve no Google Play
              </p>
            )}
          </div>
          <p className="mt-8 text-sm text-white/80">
            Nenhum dado passa por servidor nosso: a lista viaja dentro da mensagem.{' '}
            <Link href={mandalista.privacyPath} className="font-medium text-white underline underline-offset-4">
              Política de privacidade
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
