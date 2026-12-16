import type { Metadata } from "next";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacidadePage() {
  return (
    <section className="gutter mx-auto max-w-3xl pb-32 pt-40">
      <PlaceholderTag>Texto-base: revisar com o jurídico</PlaceholderTag>
      <h1 className="display mt-8 text-6xl text-bone md:text-7xl">Política de privacidade</h1>
      <div className="mt-10 space-y-6 text-[0.95rem] leading-[1.8] text-bone/70">
        <p>
          Este site usa cookies de medição (Google Analytics 4 e Meta Pixel) somente depois que você aceita no aviso de cookies. Sem o seu
          aceite, nenhuma dessas ferramentas é carregada. Com o aceite, também avisamos a Meta pelo nosso servidor (API de Conversões)
          quando você abre uma página ou toca em Agendar ou WhatsApp, junto com o endereço IP, o navegador, o país e um código da visita
          (codificado) usados naquele momento, para
          medir os anúncios. O site não envia seu nome, telefone ou e-mail.
        </p>
        <p>
          Também contamos, de forma anônima e sem cookies, as visitas e os toques nos botões do site (por exemplo, Agendar), com a cidade
          aproximada e o tipo de aparelho. Não guardamos seu IP, nome ou telefone, e cada visita recebe um código temporário que some ao
          fechar a página.
        </p>
        <p>
          Os dados coletados servem para entender como o site é usado e para medir o resultado das nossas campanhas. Não vendemos dados
          pessoais.
        </p>
        <p>
          Quando você nos chama pelo WhatsApp ou agenda um horário, os dados informados são usados para o atendimento, conforme a Lei
          Geral de Proteção de Dados (Lei nº 13.709/2018). Para medir se os nossos anúncios trazem clientes, avisamos a Meta quando
          você chama, agenda e é atendido, com o seu número de WhatsApp em forma codificada (hash, que não permite recuperar o número) e
          o valor do serviço. Se não quiser esse envio, é só pedir pelos nossos canais de contato.
        </p>
        <p>Para pedir acesso, correção ou exclusão dos seus dados, fale com a Dom Pablo pelos canais de contato deste site.</p>
      </div>
    </section>
  );
}
