import { useEffect, useState } from "react";
import type { ConsultaTotais as ConsultaTotaisType } from "../types";
import { totaisApi } from "../api/api";

// Formata número como moeda brasileira (BRL).
function formatarReal(valor: number) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Componente que exibe os totais por pessoa e o total geral de receitas/despesas.
export default function ConsultaTotais() {
  const [dados, setDados] = useState<ConsultaTotaisType | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    totaisApi
      .consultar()
      .then(setDados)
      .catch((e) => setErro((e as Error).message));
  }, []);

  if (erro) return <p className="text-despesa text-sm">{erro}</p>;
  if (!dados) return <p className="text-sm text-ink/50">Carregando...</p>;

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-ink/5">
      <h2 className="font-semibold text-lg mb-4">Totais por pessoa</h2>

      {dados.porPessoa.length === 0 ? (
        <p className="text-sm text-ink/50">Nenhuma pessoa cadastrada ainda.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink/50 border-b border-ink/10">
                <th className="py-2 pr-4 font-medium">Pessoa</th>
                <th className="py-2 pr-4 font-medium text-right">Receitas</th>
                <th className="py-2 pr-4 font-medium text-right">Despesas</th>
                <th className="py-2 font-medium text-right">Saldo</th>
              </tr>
            </thead>
            <tbody>
              {dados.porPessoa.map((p) => (
                <tr key={p.pessoaId} className="border-b border-ink/5">
                  <td className="py-2.5 pr-4">{p.pessoaNome}</td>
                  <td className="py-2.5 pr-4 text-right text-receita">
                    {formatarReal(p.totalReceitas)}
                  </td>
                  <td className="py-2.5 pr-4 text-right text-despesa">
                    {formatarReal(p.totalDespesas)}
                  </td>
                  <td
                    className={`py-2.5 text-right font-semibold ${
                      p.saldo >= 0 ? "text-receita" : "text-despesa"
                    }`}
                  >
                    {formatarReal(p.saldo)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-ink/15 font-semibold">
                <td className="py-3 pr-4">Total geral</td>
                <td className="py-3 pr-4 text-right text-receita">
                  {formatarReal(dados.totalGeralReceitas)}
                </td>
                <td className="py-3 pr-4 text-right text-despesa">
                  {formatarReal(dados.totalGeralDespesas)}
                </td>
                <td
                  className={`py-3 text-right ${dados.saldoGeral >= 0 ? "text-receita" : "text-despesa"}`}
                >
                  {formatarReal(dados.saldoGeral)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  );
}
