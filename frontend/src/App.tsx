// Componente raiz do app React: gerencia abas e monta as views.
import { useState } from 'react'
import CadastroPessoas from './components/CadastroPessoas'
import CadastroTransacoes from './components/CadastroTransacoes'
import ConsultaTotais from './components/ConsultaTotais'

type Aba = 'pessoas' | 'transacoes' | 'totais'

const ABAS: { id: Aba; label: string }[] = [
  { id: 'pessoas', label: 'Pessoas' },
  { id: 'transacoes', label: 'Transações' },
  { id: 'totais', label: 'Totais' }
]

export default function App() {
  const [aba, setAba] = useState<Aba>('pessoas')

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-ink/10 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-5">
          <h1 className="text-xl font-bold">Controle de Gastos Residenciais</h1>
                  <p className="text-sm text-ink/50">Organize as finanças de casa em um só lugar 👨‍👩‍👦</p>
        </div>
      </header>

      <nav className="max-w-4xl mx-auto px-6 pt-5">
        <div className="inline-flex bg-white rounded-lg p-1 border border-ink/10">
          {ABAS.map(a => (
            <button
              key={a.id}
              onClick={() => setAba(a.id)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${
                aba === a.id ? 'bg-accent text-white' : 'text-ink/60 hover:text-ink'
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-6">
        {aba === 'pessoas' && <CadastroPessoas />}
        {aba === 'transacoes' && <CadastroTransacoes />}
        {aba === 'totais' && <ConsultaTotais />}
      </main>
    </div>
  )
}
