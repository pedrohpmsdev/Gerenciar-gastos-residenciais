import { useEffect, useState } from "react";
import type { Pessoa, Transacao, TipoTransacao } from "../types";
import { pessoasApi, transacoesApi } from "../api/api";

// Componente para cadastrar e listar transações.
// Carrega pessoas e transações, valida e envia novas transações à API.
export default function CadastroTransacoes() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);

  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [tipo, setTipo] = useState<TipoTransacao>("Despesa");
  const [pessoaId, setPessoaId] = useState("");

  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);

  // Carrega simultaneamente pessoas e transações e atualiza o estado.
  async function carregarTudo() {
    const [p, t] = await Promise.all([
      pessoasApi.listar(),
      transacoesApi.listar(),
    ]);
    setPessoas(p);
    setTransacoes(t);
  }

  useEffect(() => {
    carregarTudo();
  }, []);

  const pessoaSelecionada = pessoas.find((p) => p.id === Number(pessoaId));
  const pessoaEhMenor = pessoaSelecionada
    ? pessoaSelecionada.idade < 18
    : false;

  // Valida e envia nova transação para a API, então recarrega os dados.
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);

    const valorNum = Number(valor);
    if (
      !descricao.trim() ||
      Number.isNaN(valorNum) ||
      valorNum <= 0 ||
      !pessoaId
    ) {
      setErro(
        "Preencha descrição, valor (maior que zero) e selecione uma pessoa.",
      );
      return;
    }

    setCarregando(true);
    try {
      await transacoesApi.criar(
        descricao.trim(),
        valorNum,
        tipo,
        Number(pessoaId),
      );
      setDescricao("");
      setValor("");
      await carregarTudo();
    } catch (e) {
      setErro((e as Error).message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-[320px_1fr]">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl p-5 shadow-sm border border-ink/5 h-fit"
      >
        <h2 className="font-semibold text-lg mb-4">Nova transação</h2>

        <label className="block text-sm mb-1 text-ink/70">Pessoa</label>
        <select
          value={pessoaId}
          onChange={(e) => {
            setPessoaId(e.target.value);
            const p = pessoas.find((x) => x.id === Number(e.target.value));
            if (p && p.idade < 18) setTipo("Despesa");
          }}
          className="w-full mb-3 rounded-lg border border-ink/15 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="">Selecione...</option>
          {pessoas.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nome} ({p.idade} anos)
            </option>
          ))}
        </select>

        {pessoaEhMenor && (
          <p className="text-xs text-accent bg-accent/10 rounded-lg px-3 py-2 mb-3">
            Pessoa menor de idade: apenas despesas podem ser cadastradas.
          </p>
        )}

        <label className="block text-sm mb-1 text-ink/70">Descrição</label>
        <input
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          className="w-full mb-3 rounded-lg border border-ink/15 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder="Ex: Supermercado"
        />

        <label className="block text-sm mb-1 text-ink/70">Valor (R$)</label>
        <input
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          type="number"
          min={0}
          step="0.01"
          className="w-full mb-3 rounded-lg border border-ink/15 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder="Ex: 150.00"
        />

        <label className="block text-sm mb-1 text-ink/70">Tipo</label>
        <div className="flex gap-2 mb-4">
          <button
            type="button"
            onClick={() => setTipo("Receita")}
            disabled={pessoaEhMenor}
            className={`flex-1 rounded-lg py-2 text-sm font-medium border transition ${
              tipo === "Receita"
                ? "bg-receita text-white border-receita"
                : "border-ink/15 text-ink/70 disabled:opacity-40"
            }`}
          >
            Receita
          </button>
          <button
            type="button"
            onClick={() => setTipo("Despesa")}
            className={`flex-1 rounded-lg py-2 text-sm font-medium border transition ${
              tipo === "Despesa"
                ? "bg-despesa text-white border-despesa"
                : "border-ink/15 text-ink/70"
            }`}
          >
            Despesa
          </button>
        </div>

        {erro && <p className="text-despesa text-sm mb-3">{erro}</p>}

        <button
          type="submit"
          disabled={carregando}
          className="w-full bg-accent text-white rounded-lg py-2 text-sm font-medium hover:opacity-90 disabled:opacity-50"
        >
          {carregando ? "Salvando..." : "Cadastrar transação"}
        </button>
      </form>

      <div className="bg-white rounded-xl p-5 shadow-sm border border-ink/5 min-w-0">
        <h2 className="font-semibold text-lg mb-4">Transações cadastradas</h2>

        {transacoes.length === 0 ? (
          <p className="text-sm text-ink/50">
            Nenhuma transação cadastrada ainda.
          </p>
        ) : (
          <ul className="divide-y divide-ink/10">
            {transacoes.map((t) => (
              <li
                key={t.id}
                className="py-3 flex items-start justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="font-medium break-words">{t.descricao}</p>
                  <p className="text-xs text-ink/50">
                    Id: {t.id} · {t.pessoaNome}
                  </p>
                </div>
                <span
                  className={`text-sm font-semibold whitespace-nowrap shrink-0 ${
                    t.tipo === "Receita" ? "text-receita" : "text-despesa"
                  }`}
                >
                  {t.tipo === "Receita" ? "+" : "-"} R$ {t.valor.toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
