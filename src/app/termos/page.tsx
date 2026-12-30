import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, contactEmail } from "@/components/legal-page";
import { plans } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "As regras para usar o Studio Schedulle.",
  alternates: { canonical: "/termos" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Termos de Uso" updatedAt="30 de dezembro de 2026">
      <p>
        Estes termos regem o uso do site, do painel de gestão, do aplicativo e do atendimento do
        Studio Schedulle, serviço da Studio Schedulle Serviços (CNPJ 61.617.284/0001-54). Ao criar uma conta ou usar o serviço, você concorda com eles e com a{" "}
        <Link href="/privacidade">Política de Privacidade</Link>.
      </p>

      <h2>1. O serviço</h2>
      <p>
        O Studio Schedulle é uma plataforma de agendamento com pagamento integrado para profissionais
        de beleza e bem-estar. O estabelecimento (empreendedor) organiza agenda, serviços e
        profissionais; o cliente agenda e paga. Os serviços de beleza e bem-estar são prestados pelo
        estabelecimento e por seus profissionais, que respondem pela qualidade, pelos preços e pelo
        cumprimento do horário. O Studio Schedulle responde pelo funcionamento da plataforma, sem
        prejuízo do que o Código de Defesa do Consumidor determina.
      </p>

      <h2>2. Conta</h2>
      <p>
        O cadastro é destinado a maiores de 18 anos. Informe dados verdadeiros e mantenha-os
        atualizados. Você é responsável por guardar a sua senha e pelo que for feito na sua conta.
        Avise-nos se suspeitar de uso indevido.
      </p>

      <h2>3. Planos e cobrança do estabelecimento</h2>
      <ul>
        {plans.map((plan) => (
          <li key={plan.id}>
            <strong>{plan.name}:</strong> {plan.priceLabel} por mês, taxa de {plan.feeLabel},{" "}
            {plan.professionalsLabel.toLowerCase()}.
          </li>
        ))}
      </ul>
      <p>
        O plano e a assinatura são da conta. Depois de confirmar o e-mail com o código de 6 dígitos,
        o primeiro mês é pago antes do cadastro do estabelecimento. Não há período grátis.
      </p>
      <ul>
        <li>
          <strong>Cartão de crédito:</strong> a primeira mensalidade é cobrada na hora e as seguintes,
          automaticamente, a cada mês. O número do cartão é cifrado antes do envio à empresa de
          pagamentos e não fica guardado.
        </li>
        <li>
          <strong>Pix:</strong> ao pagar o primeiro QR Code pelo Pix Automático, você autoriza o
          débito das mensalidades seguintes. Se o Pix Automático não estiver disponível, cada mês é
          pago por um QR Code enviado por e-mail antes do vencimento.
        </li>
      </ul>
      <p>Se uma cobrança for recusada ou não for paga, o acesso é pausado até a regularização.</p>
      <p>
        <strong>Arrependimento em 7 dias:</strong> cancelando em até 7 dias do primeiro pagamento
        (art. 49 do Código de Defesa do Consumidor), devolvemos o valor pago inteiro, pelo mesmo meio
        de pagamento. No cartão, o prazo para o estorno aparecer na fatura depende do banco. Depois
        desses 7 dias, a mensalidade do período já iniciado não é reembolsada, salvo nos casos em que
        a lei garantir o reembolso.
      </p>
      <p>
        A mensalidade é renovada a cada mês e a taxa por transação é descontada de cada pagamento
        recebido pela plataforma. Não há taxa de adesão, fidelidade nem multa de cancelamento.
        Mudanças de plano valem a partir do ciclo seguinte. Alterações de preço serão avisadas com
        pelo menos 30 dias de antecedência.
      </p>

      <h2>4. Pausa e cancelamento do plano</h2>
      <p>
        Você pode pausar ou cancelar o plano a qualquer momento no próprio painel, ou pedir pelo
        e-mail <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
      </p>
      <p>
        A pausa dura até 3 meses. Avisamos por e-mail 7 dias antes do fim desse prazo e, sem
        reativação, o plano é cancelado.
      </p>
      <p>
        Cancelando dentro dos 7 dias, o acesso termina na hora e os dados do negócio são apagados.
        Cancelando depois, o acesso e os dados ficam disponíveis até o fim do mês pago e
        então são apagados. A sua conta de login, os registros de pagamento e o que a lei exigir
        guardar são mantidos. Exporte ou anote antes o que precisar.
      </p>

      <h2>5. Pagamentos dos clientes e repasses</h2>
      <p>
        Os pagamentos são feitos por Pix e, quando disponível, por cartão, e processados por empresa
        de pagamentos parceira (Asaas). O valor é dividido entre a taxa da plataforma, o
        estabelecimento e o profissional, conforme o plano e a comissão configurada. Os repasses
        seguem a periodicidade permitida no plano e dependem da aprovação do cadastro de quem recebe
        junto à empresa de pagamentos e de dados bancários corretos.
      </p>

      <h2>6. Cancelamentos e reembolsos de atendimentos</h2>
      <p>
        Remarcações, cancelamentos, faltas e reembolsos seguem a política informada pelo
        estabelecimento, respeitados os direitos do consumidor, inclusive o de arrependimento em até
        7 dias nas contratações a distância (art. 49 do Código de Defesa do Consumidor), quando
        aplicável.
      </p>

      <h2>7. Deveres do estabelecimento</h2>
      <p>
        O estabelecimento deve ter autorização para cadastrar os dados dos seus profissionais, usar
        os dados dos clientes apenas para atendê-los, cumprir a LGPD e as obrigações fiscais,
        trabalhistas e sanitárias do seu negócio.
      </p>

      <h2>8. O que não é permitido</h2>
      <ul>
        <li>Usar o serviço para fraude, lavagem de dinheiro ou outra atividade ilegal.</li>
        <li>Criar agendamentos ou contas falsas, ou se passar por outra pessoa.</li>
        <li>Tentar acessar dados de terceiros, burlar a segurança ou sobrecarregar o sistema.</li>
        <li>Copiar, revender ou fazer engenharia reversa da plataforma sem autorização.</li>
      </ul>
      <p>
        Podemos suspender ou encerrar contas que descumpram estes termos, informando o motivo, salvo
        quando a lei ou a segurança impedirem.
      </p>

      <h2>9. Disponibilidade e responsabilidade</h2>
      <p>
        Trabalhamos para manter o serviço disponível, mas pode haver interrupções para manutenção ou
        por falhas de terceiros, como provedores de internet, pagamentos e hospedagem. Na medida
        permitida pela lei, não respondemos por lucros cessantes ou danos indiretos decorrentes
        dessas interrupções. Nada aqui afasta direitos garantidos ao consumidor.
      </p>

      <h2>10. Propriedade intelectual</h2>
      <p>
        A marca, o logotipo, o software e os textos do Studio Schedulle pertencem a nós. Os dados e
        conteúdos que você cadastra continuam seus; você nos autoriza a usá-los apenas para prestar o
        serviço.
      </p>

      <h2>11. Mudanças nos termos</h2>
      <p>
        Podemos atualizar estes termos. Mudanças relevantes serão avisadas por e-mail ou no próprio
        serviço, e quem não concordar pode encerrar a conta.
      </p>

      <h2>12. Lei e foro</h2>
      <p>
        Aplica-se a lei brasileira. O consumidor pode propor ação no foro do seu domicílio; nos
        demais casos, vale o foro definido pela legislação processual. Dúvidas:{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
      </p>
    </LegalPage>
  );
}
