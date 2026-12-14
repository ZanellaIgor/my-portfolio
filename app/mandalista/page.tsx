import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Inbox, ListChecks, Send, ShieldCheck } from 'lucide-react';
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

const features = [
  {
    icon: Send,
    title: 'Mande por qualquer app',
    text: 'Toque em Mandar e escolha WhatsApp, Telegram, SMS ou e-mail. A lista chega como uma mensagem fácil de ler, mesmo para quem não tem o app.',
  },
  {
    icon: Inbox,
    title: 'Receba pronta',
    text: 'Recebeu uma lista? Segure a mensagem, toque em Compartilhar e escolha MandaLista. Ela abre pronta para riscar. Se mandarem de volta, a sua lista é atualizada, sem duplicar.',
  },
  {
    icon: ListChecks,
    title: 'Feito para o mercado',
    text: 'Adicione vários itens de uma vez ("arroz, feijão, leite"), toque para riscar e veja quanto falta. Removeu sem querer? Tem Desfazer.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacidade de verdade',
    text: 'Suas listas ficam só no seu aparelho. Sem cadastro, sem nuvem, sem anúncios e sem rastreamento. O app nem tem permissão de internet.',
  },
];

/** Verde do app; no tema escuro um tom mais claro para manter o contraste (WCAG AA). */
const brandText = 'text-[#17753F] dark:text-[#5BD08A]';
const brandBorder = 'border-[#17753F] dark:border-[#5BD08A]';

const screenshots = [
  { src: '/mandalista-listas.jpg', alt: 'Tela Minhas listas, com três listas e o progresso de cada uma' },
  { src: '/mandalista-lista.jpg', alt: 'Lista do mercado com itens a comprar e itens já no carrinho' },
];

export default function MandaListaPage() {
  return (
    <>
      <section className="container max-w-4xl py-16 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-[1.1fr_1fr]">
          <div className="space-y-6">
            <Image
              src="/mandalista-icon.png"
              alt={`Ícone do ${mandalista.name}`}
              width={88}
              height={88}
              priority
              className="rounded-[22px] shadow-md"
            />
            <div className="space-y-3">
              <h1 className="font-heading text-hero font-bold">{mandalista.name}</h1>
              <p className="text-xl text-muted-foreground">{mandalista.tagline}</p>
            </div>

            {mandalista.released ? (
              <a
                href={mandalistaPlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center rounded-lg px-6 font-semibold text-white shadow transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                style={{ backgroundColor: mandalista.brandColor }}
              >
                Baixar no Google Play
              </a>
            ) : (
              <p className={`inline-flex h-12 items-center rounded-lg border-2 px-6 font-semibold ${brandText} ${brandBorder}`}>
                Em breve no Google Play
              </p>
            )}
            <p className="text-sm text-muted-foreground">Android · Grátis · Sem anúncios · Sem cadastro</p>
          </div>

          <div className="flex justify-center gap-4">
            {screenshots.map((shot, i) => (
              <Image
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                width={375}
                height={812}
                priority
                sizes="(min-width: 768px) 200px, 45vw"
                className={`w-[45%] max-w-[200px] rounded-[28px] border-[6px] border-foreground/90 shadow-xl ${
                  i === 1 ? 'mt-10' : ''
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="recursos" className="border-t border-border bg-muted/40 py-16">
        <div className="container max-w-4xl">
          <h2 id="recursos" className="mb-10 text-center font-heading text-2xl font-bold">
            Do grupo da família para o carrinho
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl border border-border bg-card p-6">
                <Icon className={`mb-3 h-7 w-7 ${brandText}`} aria-hidden />
                <h3 className="mb-2 font-heading text-lg font-semibold">{title}</h3>
                <p className="text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="como-funciona" className="container max-w-4xl py-16">
        <h2 id="como-funciona" className="mb-8 text-center font-heading text-2xl font-bold">
          Como funciona
        </h2>
        <ol className="mx-auto grid max-w-3xl gap-6 md:grid-cols-3">
          {[
            'Monte a lista no app, digitando ou tocando nas sugestões.',
            'Toque em Mandar e escolha o WhatsApp da pessoa que vai ao mercado.',
            'Ela abre a lista no MandaLista e vai riscando. Quer mostrar o que já comprou? É só mandar de volta.',
          ].map((step, i) => (
            <li key={step} className="flex gap-4">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold text-white"
                style={{ backgroundColor: mandalista.brandColor }}
                aria-hidden
              >
                {i + 1}
              </span>
              <p className="text-muted-foreground">{step}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 text-center text-sm text-muted-foreground">
          Nenhum dado passa por servidor nosso: a lista viaja dentro da mensagem, pelo app que você escolher.{' '}
          <Link href={mandalista.privacyPath} className="font-medium text-foreground underline underline-offset-4">
            Leia a política de privacidade
          </Link>
          .
        </p>
      </section>
    </>
  );
}
