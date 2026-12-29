import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, contactEmail } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Excluir conta",
  description: "Como excluir a sua conta do Studio Schedulle e o que acontece com os seus dados.",
  alternates: { canonical: "/excluir-conta" },
};

export default function DeleteAccountPage() {
  return (
    <LegalPage title="Excluir a sua conta" updatedAt="28 de dezembro de 2026">
      <p>
        Vale para a conta do aplicativo Studio Schedulle, da Studio Schedulle Serviços, e para a
        conta do painel de gestão.
      </p>

      <h2>Pelo aplicativo</h2>
      <ul>
        <li>Entre na sua conta e abra o Perfil.</li>
        <li>Toque em “Excluir minha conta” e confirme.</li>
        <li>Se houver horários marcados, cancele-os antes na Agenda.</li>
      </ul>

      <h2>Sem o aplicativo</h2>
      <p>
        Escreva para <a href={`mailto:${contactEmail}?subject=Excluir%20minha%20conta`}>{contactEmail}</a>{" "}
        a partir do e-mail cadastrado, pedindo a exclusão. Respondemos nos prazos da LGPD.
      </p>

      <h2>O que é apagado e o que fica</h2>
      <p>
        Apagamos ou anonimizamos o nome, o e-mail, a senha e o vínculo com a conta Google. Registros
        de agendamento e pagamento, sem o seu nome no cadastro, e o que for exigido por lei, para
        defesa em processos ou para prevenir fraudes continuam guardados. Os detalhes estão na{" "}
        <Link href="/privacidade">Política de Privacidade</Link>.
      </p>
    </LegalPage>
  );
}
