// Tipo textual usado no frontend para representar receitas/despesas.
export type TipoTransacao = 'Receita' | 'Despesa'

// Representa uma pessoa cadastrada (retornada pela API).
export interface Pessoa {
  id: number
  nome: string
  idade: number
}

// Representa uma transação retornada pela API.
export interface Transacao {
  id: number
  descricao: string
  valor: number
  tipo: TipoTransacao
  pessoaId: number
  pessoaNome: string
}

// Totais agregados por pessoa.
export interface TotalPorPessoa {
  pessoaId: number
  pessoaNome: string
  totalReceitas: number
  totalDespesas: number
  saldo: number
}

// Estrutura retornada pela API de totais: lista por pessoa e totais gerais.
export interface ConsultaTotais {
  porPessoa: TotalPorPessoa[]
  totalGeralReceitas: number
  totalGeralDespesas: number
  saldoGeral: number
}
