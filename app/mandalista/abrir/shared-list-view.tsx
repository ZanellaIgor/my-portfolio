'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { mandalista, mandalistaPlayUrl } from '@/data/mandalista';
import { profile } from '@/data/profile';
import { parseLinkPayload, type SharedList } from '@/lib/mandalista-link';

type State = { payload: string; list: SharedList | null; isAndroid: boolean };

/** Marcações feitas aqui sobrevivem a um recarregamento da aba (o celular descarta abas em segundo plano). */
const storageKey = (payload: string) => `mandalista:${payload}`;

function restoreChecks(payload: string, list: SharedList): SharedList {
  try {
    const checks: unknown = JSON.parse(sessionStorage.getItem(storageKey(payload)) ?? 'null');
    if (!Array.isArray(checks) || checks.length !== list.items.length) return list;
    return { ...list, items: list.items.map((item, i) => ({ ...item, checked: checks[i] === true })) };
  } catch {
    return list;
  }
}

/** Abre o app pelo Chrome e afins; sem o app, vai para `fallback`. */
function appUrl(payload: string) {
  const fallback = mandalista.released ? mandalistaPlayUrl : `${profile.urls.site}${mandalista.path}`;
  return `intent://abrir?d=${payload}#Intent;scheme=mandalista;package=${mandalista.packageName};S.browser_fallback_url=${encodeURIComponent(fallback)};end`;
}

/** Mostra a lista que veio no link. O conteúdo fica depois do "#" e não chega ao servidor. */
export function SharedListView() {
  const [state, setState] = useState<State | null>(null);

  useEffect(() => {
    const read = () => {
      const payload = window.location.hash.slice(1);
      const list = parseLinkPayload(payload);
      setState({
        payload,
        list: list && restoreChecks(payload, list),
        isAndroid: /android/i.test(navigator.userAgent),
      });
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  if (!state) {
    return (
      <p role="status" className="container max-w-xl py-16 text-center text-muted-foreground">
        Abrindo lista…
      </p>
    );
  }

  const { payload, list, isAndroid } = state;

  if (!list) {
    return (
      <div className="container max-w-xl space-y-3 py-16 text-center">
        <h1 className="font-heading text-2xl font-bold">Este link está incompleto</h1>
        <p className="text-muted-foreground">
          Volte à mensagem e toque no link de novo, ou peça para mandarem a lista outra vez.
        </p>
        <Link href={mandalista.path} className="inline-block font-medium underline underline-offset-4">
          Conhecer o {mandalista.name}
        </Link>
      </div>
    );
  }

  const toggle = (index: number) => {
    const items = list.items.map((item, i) => (i === index ? { ...item, checked: !item.checked } : item));
    setState({ ...state, list: { ...list, items } });
    try {
      sessionStorage.setItem(storageKey(payload), JSON.stringify(items.map((item) => item.checked)));
    } catch {
      // Sem armazenamento (aba anônima, por exemplo): a marcação vale até recarregar
    }
  };

  const done = list.items.filter((item) => item.checked).length;

  return (
    <div className="container max-w-xl space-y-6 py-8">
      <header className="space-y-1">
        <h1 className="break-words font-heading text-3xl font-bold tracking-tight">{list.name}</h1>
        <p className="text-muted-foreground" aria-live="polite">
          {done} de {list.items.length} no carrinho
        </p>
      </header>

      {isAndroid ? (
        <a
          href={appUrl(payload)}
          className="flex min-h-12 items-center justify-center rounded-xl bg-[#17753F] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#17753F]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Abrir no aplicativo
        </a>
      ) : null}

      <ul className="space-y-2">
        {list.items.map((item, i) => (
          <li key={i}>
            <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-border bg-card px-4 py-3">
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => toggle(i)}
                className="h-5 w-5 shrink-0 accent-[#17753F]"
              />
              <span className={`min-w-0 break-words ${item.checked ? 'text-muted-foreground line-through' : ''}`}>
                {item.name}
              </span>
            </label>
          </li>
        ))}
      </ul>

      <p className="text-sm text-muted-foreground">
        Dá para riscar aqui mesmo: as marcações ficam só nesta aba. A lista veio dentro do link e não é enviada
        ao site.
      </p>
    </div>
  );
}
