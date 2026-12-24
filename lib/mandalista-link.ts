/**
 * Lê a lista que vem no link do MandaLista: /mandalista/abrir#<conteúdo>.
 *
 * ⚠️ Cópia do leitor do app (lista-compras, src/lib/shareLink.ts), onde o formato está descrito.
 * Links já enviados precisam continuar abrindo. Exemplo que vale para os dois:
 * "1RmVpcmEKLU1hw6fDoworUMOjbw" = lista "Feira", "Maçã" a comprar e "Pão" no carrinho.
 */
export type SharedList = { name: string; items: { name: string; checked: boolean }[] };

const VERSION = '1';
const MAX_PAYLOAD_LENGTH = 60_000;
const MAX_ITEMS = 300;

const clean = (text: string, max: number) =>
  text
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)
    .trim();

export function parseLinkPayload(payload: string): SharedList | null {
  if (!/^[\w-]+$/.test(payload) || !payload.startsWith(VERSION) || payload.length > MAX_PAYLOAD_LENGTH) {
    return null;
  }
  try {
    const base64 = payload.slice(VERSION.length).replace(/-/g, '+').replace(/_/g, '/');
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    const [rawName, ...lines] = new TextDecoder('utf-8', { fatal: true }).decode(bytes).split('\n');
    const name = clean(rawName, 40);
    const items = lines
      .filter((line) => /^[+-]/.test(line))
      .map((line) => ({ name: clean(line.slice(1), 80), checked: line.startsWith('+') }))
      .filter((item) => item.name)
      .slice(0, MAX_ITEMS);
    return name && items.length ? { name, items } : null;
  } catch {
    return null; // link cortado ou alterado
  }
}
