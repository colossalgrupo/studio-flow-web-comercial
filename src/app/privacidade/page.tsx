import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, contactEmail } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como o Studio Schedulle trata os seus dados pessoais, de acordo com a LGPD.",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Política de Privacidade" updatedAt="30 de dezembro de 2026">
      <p>
        Esta política explica quais dados pessoais o Studio Schedulle coleta, para que usa, com quem
        compartilha e quais são os seus direitos, conforme a Lei Geral de Proteção de Dados (Lei nº
        13.709/2018, LGPD). Ela vale para o site studioschedulle.com.br, o painel de gestão, o
        aplicativo Android e o nosso atendimento pelo WhatsApp.
      </p>

      <h2>1. Quem é o responsável</h2>
      <p>
        A Studio Schedulle Serviços (Studio Schedulle), CNPJ 61.617.284/0001-54, é a controladora dos dados das contas na
        plataforma. O canal para qualquer
        assunto sobre privacidade é <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
      </p>
      <p>
        Nos dados dos clientes e profissionais de cada estabelecimento (agenda, atendimentos e
        comissões), o estabelecimento também decide como usá-los e responde por esse uso. Nessa
        parte, atuamos em nome dele.
      </p>

      <h2>2. Dados que coletamos</h2>
      <ul>
        <li>
          <strong>Conta:</strong> nome, e-mail, senha (guardada apenas em formato cifrado
          irreversível), tipo de perfil e plano escolhido.
        </li>
        <li>
          <strong>Login com Google:</strong> nome, e-mail, confirmação de que o e-mail é verificado e
          o identificador da sua conta Google. Não recebemos a sua senha do Google.
        </li>
        <li>
          <strong>Estabelecimentos:</strong> nome do negócio, categoria, endereço, CPF ou CNPJ, data
          de nascimento, tipo de empresa e faturamento mensal.
        </li>
        <li>
          <strong>Profissionais cadastrados pelo estabelecimento:</strong> nome, CPF, e-mail,
          telefone, data de nascimento, especialidades, comissão, renda mensal, chave Pix e dados
          bancários.
        </li>
        <li>
          <strong>Agendamentos e pagamentos:</strong> serviço, profissional, data e horário, valor,
          forma e situação do pagamento e a divisão dos valores. O CPF informado para pagar é enviado
          à empresa que processa o pagamento.
        </li>
        <li>
          <strong>Cartão de crédito no aplicativo:</strong> número, nome, validade, código de
          segurança, CEP, número do endereço e celular do titular saem do aparelho cifrados, passam
          pelo nosso servidor e são enviados à empresa que processa o pagamento. Não guardamos o
          número nem o código de segurança. Se você pedir para salvar o cartão, guardamos um código
          cifrado fornecido por essa empresa, os quatro últimos dígitos e a bandeira, até você
          remover o cartão ou excluir a conta.
        </li>
        <li>
          <strong>Mensalidade do plano:</strong> CPF ou CNPJ, celular e endereço de cobrança. O
          cartão digitado no painel sai do navegador cifrado, passa pelo nosso servidor e é enviado à
          empresa que processa o pagamento. Guardamos só a bandeira e os quatro últimos dígitos.
        </li>
        <li>
          <strong>WhatsApp:</strong> número, nome do perfil e mensagens trocadas com o nosso
          atendimento.
        </li>
        <li>
          <strong>Dados técnicos:</strong> registros de funcionamento e segurança do servidor, como
          endereço IP, data, hora e erros.
        </li>
      </ul>
      <p>
        O aplicativo pede a sua localização aproximada, se você permitir, para mostrar os
        estabelecimentos perto de você. A distância é calculada no próprio aparelho, que pode
        consultar o serviço de endereços do Google, e a sua posição não é enviada aos nossos
        servidores. Você pode recusar e digitar um bairro ou CEP. O aplicativo não coleta
        contatos, fotos ou arquivos.
      </p>

      <h2>3. Para que usamos e com qual base legal</h2>
      <ul>
        <li>
          Criar a conta, agendar, cobrar, dividir e repassar valores e dar suporte: execução do
          contrato (art. 7º, V).
        </li>
        <li>
          Cumprir obrigações fiscais, contábeis, de prevenção a fraudes em pagamentos e ordens de
          autoridades: obrigação legal (art. 7º, II).
        </li>
        <li>
          Manter o serviço seguro, corrigir falhas e responder contatos comerciais: legítimo
          interesse (art. 7º, IX).
        </li>
        <li>Quando pedirmos o seu consentimento, você pode retirá-lo a qualquer momento.</li>
      </ul>
      <p>
        Enviamos e-mails de confirmação de cadastro, código de acesso, redefinição de senha e avisos
        sobre a cobrança e o cancelamento. Não
        vendemos dados pessoais nem os usamos para publicidade de terceiros.
      </p>

      <h2>4. Com quem compartilhamos</h2>
      <ul>
        <li>
          <strong>Entre usuários:</strong> o estabelecimento vê o nome de quem agendou e os dados do
          atendimento. Nome do estabelecimento, categoria, endereço, serviços, horários e o nome e as
          especialidades dos profissionais podem ser exibidos a quem procura um horário.
        </li>
        <li>
          <strong>ViaCEP:</strong> ao digitar um CEP no painel ou no aplicativo, só o número do CEP
          é enviado a esse serviço para preencher ou mostrar o endereço. Como em qualquer consulta
          pela internet, ele recebe também o endereço IP do aparelho.
        </li>
        <li>
          <strong>Asaas:</strong> processamento de pagamentos, cobranças e repasses, incluindo a
          abertura das contas que recebem a divisão dos valores.
        </li>
        <li>
          <strong>Amazon Web Services e MongoDB Atlas:</strong> hospedagem e banco de dados.
        </li>
        <li>
          <strong>Resend:</strong> envio de e-mails.
        </li>
        <li>
          <strong>Google:</strong> login com a conta Google.
        </li>
        <li>
          <strong>Meta (WhatsApp) e Anthropic:</strong> o atendimento pelo WhatsApp pode ser feito
          por um assistente automático de inteligência artificial, que recebe o texto da conversa
          para responder.
        </li>
        <li>Autoridades, quando a lei ou uma ordem judicial exigir.</li>
      </ul>
      <p>
        Alguns desses fornecedores processam dados fora do Brasil, principalmente nos Estados Unidos.
        Essas transferências seguem as hipóteses do art. 33 da LGPD.
      </p>

      <h2>5. Dados da sua conta Google</h2>
      <p>
        Usamos o nome, o e-mail e o identificador recebidos do Google somente para criar e acessar a
        sua conta. Não acessamos Gmail, Agenda, Drive nem contatos, não vendemos esses dados e não os
        usamos para publicidade. O uso segue a{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">
          Política de Dados do Usuário dos Serviços de API do Google
        </a>
        , incluindo os requisitos de uso limitado. Você pode remover o acesso quando quiser em{" "}
        <a href="https://myaccount.google.com/connections">myaccount.google.com/connections</a>.
      </p>

      <h2>6. Cookies e armazenamento no seu aparelho</h2>
      <p>
        O painel usa um cookie e o armazenamento do navegador para manter você conectado (por até 7
        dias) e para lembrar o tema claro ou escuro. O aplicativo guarda a sessão cifrada no
        aparelho. Não usamos cookies de publicidade nem ferramentas de análise de navegação.
      </p>

      <h2>7. Por quanto tempo guardamos</h2>
      <p>
        Guardamos os dados enquanto a conta estiver ativa. Depois do encerramento ou de um pedido de
        exclusão, apagamos ou anonimizamos o que não precisar ser mantido por lei, para defesa em
        processos ou para prevenir fraudes. Ao cancelar o plano, os dados do negócio são apagados nos
        prazos descritos nos Termos de Uso; mantemos a conta de login, os registros de pagamento e um
        código derivado do CPF ou CNPJ, usado para não repetir ofertas. Códigos de verificação valem por 15 minutos.
      </p>

      <h2>8. Segurança</h2>
      <p>
        Usamos conexão cifrada (HTTPS), senhas protegidas por hash e controle de acesso por conta.
        Nenhum sistema é totalmente imune a falhas. Se um incidente puder causar risco ou dano
        relevante, avisaremos as pessoas afetadas e a Autoridade Nacional de Proteção de Dados
        (ANPD).
      </p>

      <h2>9. Seus direitos</h2>
      <p>
        Você pode pedir a confirmação do tratamento, acesso, correção, anonimização, bloqueio ou
        eliminação, portabilidade, informação sobre compartilhamentos, revisão de decisões
        automatizadas, além de revogar o consentimento e se opor a um tratamento. Para isso, ou para
        excluir a sua conta, escreva para{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a> a partir do e-mail cadastrado.
        Respondemos nos prazos da LGPD. Você também pode reclamar à ANPD. No aplicativo, a
        exclusão também pode ser feita no Perfil; veja <Link href="/excluir-conta">como excluir a
        conta</Link>.
      </p>

      <h2>10. Crianças e adolescentes</h2>
      <p>
        O cadastro é destinado a maiores de 18 anos. Menores só devem usar o serviço com a
        participação do responsável.
      </p>

      <h2>11. Mudanças nesta política</h2>
      <p>
        Podemos atualizar este texto. Mudanças relevantes serão avisadas por e-mail ou no próprio
        serviço. Veja também os <Link href="/termos">Termos de Uso</Link>.
      </p>
    </LegalPage>
  );
}
