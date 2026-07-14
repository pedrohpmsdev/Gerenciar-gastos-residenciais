import { useEffect, useState } from "react";
import type { Pessoa } from "../types";
import { pessoasApi } from "../api/api";

// Componente para cadastrar, listar e remover pessoas.
// Mantém o estado local das pessoas e trata validação simples de inputs.
export default function CadastroPessoas() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);

  // Busca a lista de pessoas da API e atualiza o estado.
  async function carregarPessoas() {
    try {
      const dados = await pessoasApi.listar();
      setPessoas(dados);
    } catch (e) {
      setErro((e as Error).message);
    }
  }

  useEffect(() => {
    carregarPessoas();
  }, []);

  // Trata o envio do formulário: valida, chama a API e recarrega a lista.
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);

    const idadeNum = Number(idade);
    if (!nome.trim() || Number.isNaN(idadeNum)) {
      setErro("Preencha nome e idade corretamente.");
      return;
    }

    setCarregando(true);
    try {
      await pessoasApi.criar(nome.trim(), idadeNum);
      setNome("");
      setIdade("");
      await carregarPessoas();
    } catch (e) {
      setErro((e as Error).message);
    } finally {
      setCarregando(false);
    }
  }

  // Confirma e remove uma pessoa via API, então atualiza a lista.
  async function handleDeletar(id: number) {
    const confirmar = window.confirm(
      "Remover esta pessoa também apagará todas as transações dela. Continuar?",
    );
    if (!confirmar) return;

    setErro(null);
    try {
      await pessoasApi.deletar(id);
      await carregarPessoas();
    } catch (e) {
      setErro((e as Error).message);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-[320px_1fr]">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl p-5 shadow-sm border border-ink/5 h-fit"
      >
        <h2 className="font-semibold text-lg mb-4">Nova pessoa</h2>

        <label className="block text-sm mb-1 text-ink/70">Nome</label>
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="w-full mb-3 rounded-lg border border-ink/15 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder="Ex: Pedro Simões"
        />

        <label className="block text-sm mb-1 text-ink/70">Idade</label>
        <input
          value={idade}
          onChange={(e) => setIdade(e.target.value)}
          type="number"
          min={0}
          className="w-full mb-4 rounded-lg border border-ink/15 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder="Ex: 19"
        />

        {erro && <p className="text-despesa text-sm mb-3">{erro}</p>}

        <button
          type="submit"
          disabled={carregando}
          className="w-full bg-accent text-white rounded-lg py-2 text-sm font-medium hover:opacity-90 disabled:opacity-50"
        >
          {carregando ? "Salvando..." : "Cadastrar pessoa"}
        </button>
      </form>

      <div className="bg-white rounded-xl p-5 shadow-sm border border-ink/5">
        <h2 className="font-semibold text-lg mb-4">Pessoas cadastradas</h2>

        {pessoas.length === 0 ? (
          <p className="text-sm text-ink/50">
            Nenhuma pessoa cadastrada ainda.
          </p>
        ) : (
          <ul className="divide-y divide-ink/10">
            {pessoas.map((p) => (
              <li key={p.id} className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-medium">{p.nome}</p>
                  <p className="text-xs text-ink/50">
                    Id: {p.id} · {p.idade} anos{" "}
                    {p.idade < 18 && "· menor de idade"}
                  </p>
                </div>
                <button
                  onClick={() => handleDeletar(p.id)}
                  className="text-xs text-despesa border border-despesa/30 rounded-lg px-3 py-1.5 hover:bg-despesa/10"
                >
                  Remover
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
