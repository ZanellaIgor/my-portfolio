import type React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { mandalista } from '@/data/mandalista';
import { profile } from '@/data/profile';

/** Moldura das páginas do MandaLista: barra simples (sem o menu de âncoras da home) e rodapé. */
export default function MandaListaLayout({ children }: { children: React.ReactNode }) {
  const year = new Date().getFullYear();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav
          aria-label="Navegação do MandaLista"
          className="container flex h-16 max-w-6xl items-center justify-between"
        >
          <Link
            href={mandalista.path}
            className="flex items-center gap-2 font-heading text-lg font-bold tracking-tight"
          >
            <Image
              src="/mandalista-icon.png"
              alt=""
              width={32}
              height={32}
              className="rounded-lg"
            />
            {mandalista.name}
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            {profile.name}
          </Link>
        </nav>
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-border bg-muted py-8">
        <div className="container flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-muted-foreground md:flex-row">
          <p>
            © {year} {mandalista.name} · por{' '}
            <Link href="/" className="underline-offset-4 hover:text-foreground hover:underline">
              {profile.name}
            </Link>
          </p>
          <div className="flex gap-4">
            <Link
              href={mandalista.privacyPath}
              className="underline-offset-4 hover:text-foreground hover:underline"
            >
              Política de privacidade
            </Link>
            <a
              href={`mailto:${mandalista.contactEmail}`}
              className="underline-offset-4 hover:text-foreground hover:underline"
            >
              Contato
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
