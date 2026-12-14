import { getPontos, getPontoHistorico } from "@/lib/data";
import { UltimoRelatorioClient } from "@/components/lagoa/UltimoRelatorioClient";
import { getPraiaBySlug } from "@/lib/praias";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Último Relatório — Lagoa da Conceição | Florianópolis SC",
  description:
    "Status de balneabilidade da Lagoa da Conceição por relatório do IMA/SC. Consulte o último relatório ou qualquer edição anterior.",
};

export default async function LagoaPage() {
  const LAGOA_IDS = getPraiaBySlug("lagoa")?.ids ?? [];
  const pontos = await getPontos();
  const lagoaPontos = LAGOA_IDS.map((id) => pontos.find((p) => p.id === id)).filter(Boolean) as typeof pontos;

  const historicos = await Promise.all(
    lagoaPontos.map((p) => getPontoHistorico(p.id).catch(() => ({ ponto: p, historico: [] })))
  );

  const dadosPorPonto = lagoaPontos.map((p) => ({
    ponto: p,
    historico: historicos.find((h) => h.ponto.id === p.id)?.historico ?? [],
  }));

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Último Relatório</h1>
        <p className="text-gray-500 text-sm mt-1">
          Lagoa da Conceição · Florianópolis · {lagoaPontos.length} pontos monitorados pelo IMA/SC
        </p>
      </div>

      <UltimoRelatorioClient dadosPorPonto={dadosPorPonto} />
    </div>
  );
}
