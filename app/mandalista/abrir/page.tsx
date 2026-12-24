import type { Metadata } from 'next';
import { mandalista } from '@/data/mandalista';
import { profile } from '@/data/profile';
import { SharedListView } from './shared-list-view';

/**
 * Destino do link que vai na mensagem do MandaLista. Com o app instalado, o Android abre o link
 * direto nele (public/.well-known/assetlinks.json); esta página aparece para quem não tem o app.
 * ⚠️ O endereço está dentro do app e das mensagens já enviadas: não mude nem remova a rota.
 */
const title = `Lista de compras no ${mandalista.name}`;
const description = 'Toque para abrir a lista.';

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false },
  alternates: { canonical: `${profile.urls.site}${mandalista.openPath}` },
  openGraph: {
    title,
    description,
    siteName: mandalista.name,
    locale: 'pt_BR',
    type: 'website',
    images: [{ url: `${profile.urls.site}/mandalista-icon.png` }],
  },
  twitter: { card: 'summary', title, description, images: [`${profile.urls.site}/mandalista-icon.png`] },
};

export default function OpenListPage() {
  return <SharedListView />;
}
