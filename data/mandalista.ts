import { profile } from '@/data/profile';

/**
 * Página do app MandaLista (Android) e sua política de privacidade.
 * ⚠️ A URL de `privacyPath` está cadastrada no Google Play e dentro do app:
 * não mude nem remova a rota, ou o app pode ser suspenso da loja.
 */
export const mandalista = {
  name: 'MandaLista',
  tagline: 'A lista do mercado que você manda no WhatsApp e recebe pronta.',
  description:
    'App Android de lista de compras: monte a lista, mande por WhatsApp, Telegram ou SMS e quem recebe abre a lista pronta com um toque no link. Sem cadastro, sem nuvem e sem anúncios.',
  packageName: 'com.zanellaigor.mandalista',
  /** Troque para true quando o app estiver publicado no Google Play. */
  released: false,
  path: '/mandalista',
  privacyPath: '/mandalista/privacidade',
  /** Link que vai nas mensagens do app: também não pode mudar (ver public/.well-known/assetlinks.json). */
  openPath: '/mandalista/abrir',
  privacyEffectiveDate: '23 de dezembro de 2026',
  maintainer: profile.name,
  contactEmail: profile.email,
  brandColor: '#17753F',
} as const;

export const mandalistaPlayUrl = `https://play.google.com/store/apps/details?id=${mandalista.packageName}`;
