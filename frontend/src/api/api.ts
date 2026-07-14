import type { ConsultaTotais, Pessoa, Transacao, TipoTransacao } from '../types'

// Wrapper simples das chamadas à API do backend.
// Ajuste `BASE_URL` caso a API rode em outra porta/host.
const BASE_URL = 'http://localhost:5165/api'

// Converte a `Response` em JSON e lança em caso de erro HTTP.
// Retorna `undefined` para respostas 204 (No Content).
async function tratarResposta<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const texto = await res.text()
    throw new Error(texto || `Erro na requisição (status ${res.status})`)
  }
  // Respostas 204 (No Content) não têm corpo para converter em JSON.
  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export const pessoasApi = {
  listar: (): Promise<Pessoa[]> =>
    fetch(`${BASE_URL}/pessoas`).then(res => tratarResposta<Pessoa[]>(res)),

  criar: (nome: string, idade: number): Promise<Pessoa> =>
    fetch(`${BASE_URL}/pessoas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, idade })
    }).then(res => tratarResposta<Pessoa>(res)),

  deletar: (id: number): Promise<void> =>
    fetch(`${BASE_URL}/pessoas/${id}`, { method: 'DELETE' }).then(res => tratarResposta<void>(res))
}

export const transacoesApi = {
  listar: (): Promise<Transacao[]> =>
    fetch(`${BASE_URL}/transacoes`).then(res => tratarResposta<Transacao[]>(res)),

  criar: (descricao: string, valor: number, tipo: TipoTransacao, pessoaId: number): Promise<Transacao> =>
    fetch(`${BASE_URL}/transacoes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ descricao, valor, tipo, pessoaId })
    }).then(res => tratarResposta<Transacao>(res))
}

export const totaisApi = {
  consultar: (): Promise<ConsultaTotais> =>
    fetch(`${BASE_URL}/totais`).then(res => tratarResposta<ConsultaTotais>(res))
}
