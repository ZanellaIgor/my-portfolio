import type { Metadata } from 'next';
import { mandalista } from '@/data/mandalista';
import { profile } from '@/data/profile';

/**
 * ⚠️ Esta URL está cadastrada no Google Play e dentro do app MandaLista.
 * Não mude nem remova a rota. Ao alterar o texto, atualize `privacyEffectiveDate`.
 */
export const metadata: Metadata = {
  title: `Política de privacidade · ${mandalista.name}`,
  description: `Como o app ${mandalista.name} trata suas informações: nenhum dado é coletado.`,
  alternates: { canonical: `${profile.urls.site}${mandalista.privacyPath}` },
};

export default function MandaListaPrivacyPage() {
  return (
    <article className="container max-w-3xl space-y-8 py-12 md:py-16 [&_h2]:mb-3 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-semibold [&_p]:leading-relaxed [&_p]:text-muted-foreground">
      <header className="space-y-2">
        <h1 className="font-heading text-3xl font-bold md:text-4xl">Política de privacidade</h1>
        <p className="text-sm text-muted-foreground">
          {mandalista.name} · em vigor desde {mandalista.privacyEffectiveDate}
        </p>
      </header>

      <p>
        Esta política explica como o aplicativo <strong className="text-foreground">{mandalista.name}</strong>{' '}
        (&quot;app&quot;), mantido por {mandalista.maintainer}, trata as informações de quem o usa, de acordo
        com a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018).
      </p>

      <section>
        <h2>Resumo</h2>
        <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
          <li>
            <strong className="text-foreground">Não coletamos nenhum dado.</strong> O app não tem servidor,
            nuvem ou conta de usuário.
          </li>
          <li>As listas ficam guardadas apenas no seu aparelho.</li>
          <li>Não exibimos anúncios e não usamos ferramentas de análise ou rastreamento.</li>
          <li>A versão publicada do app não tem permissão de acesso à internet.</li>
        </ul>
      </section>

      <section>
        <h2>Dados guardados no seu aparelho</h2>
        <p>
          Os nomes das suas listas e dos itens ficam salvos no armazenamento interno do aparelho e nunca são
          enviados para nós. Dependendo das configurações do seu aparelho, o Android pode incluí-los no backup
          automático da <em>sua</em> conta Google, que é controlado por você e pelo Google, não por nós. Você
          apaga esses dados apagando as listas no app ou desinstalando-o.
        </p>
      </section>

      <section>
        <h2>Quando você manda uma lista</h2>
        <p>
          Ao tocar em <strong className="text-foreground">Mandar</strong>, o app abre o menu de
          compartilhamento do seu aparelho e você escolhe para onde mandar a mensagem com a lista (WhatsApp,
          Telegram, SMS, e-mail etc.). A lista viaja apenas dentro dessa mensagem, pelo app que você escolheu,
          e a partir daí segue a política de privacidade dele. Nós não recebemos cópia.
        </p>
        <p className="mt-3">
          A mensagem também leva um link que abre a lista com um toque. A lista fica dentro do próprio link,
          depois do sinal &quot;#&quot;, parte do endereço que o navegador não envia ao site. Quem tiver o link
          consegue ver a lista, assim como quem tiver a mensagem.
        </p>
      </section>

      <section>
        <h2>Quando você recebe uma lista</h2>
        <p>
          Se você tocar no link de uma lista, escolher &quot;{mandalista.name}&quot; no menu Compartilhar de
          outro app ou colar um texto em &quot;Receber lista&quot;, o app lê apenas esse conteúdo, no próprio
          aparelho, para montar ou atualizar a lista. Sem o app instalado, o link abre uma página deste site
          que mostra a lista no seu navegador, sem enviá-la para nós; o que você riscar ali fica guardado só
          naquela aba. Como em qualquer site, a visita à página é registrada pelo serviço de hospedagem (por
          exemplo, o endereço IP), sem o conteúdo da lista. A área de transferência só é lida quando você toca em{' '}
          <strong className="text-foreground">Colar e abrir</strong>.
        </p>
      </section>

      <section>
        <h2>Permissões</h2>
        <p>
          O app usa apenas a vibração, para uma resposta curta ao marcar um item. Ele não pede acesso a
          câmera, microfone, contatos, localização, arquivos ou internet.
        </p>
      </section>

      <section>
        <h2>Crianças</h2>
        <p>O app não é direcionado a crianças e não coleta dados de ninguém, inclusive de menores.</p>
      </section>

      <section>
        <h2>Mudanças nesta política</h2>
        <p>Se esta política mudar, a nova versão será publicada nesta página com a data atualizada.</p>
      </section>

      <section>
        <h2>Contato</h2>
        <p>
          Dúvidas sobre privacidade: {mandalista.maintainer} ·{' '}
          <a
            href={`mailto:${mandalista.contactEmail}`}
            className="font-medium text-foreground underline underline-offset-4"
          >
            {mandalista.contactEmail}
          </a>
        </p>
      </section>
    </article>
  );
}
