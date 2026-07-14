# Controle de Gastos Residenciais

Sistema para controle de gastos residenciais: cadastro de pessoas, cadastro de
transações (receitas/despesas) e consulta de totais.

- **Back-end:** .NET 8 (ASP.NET Core Web API) + Entity Framework Core + SQLite
- **Front-end:** React + TypeScript (Vite) + Tailwind CSS

Os dados são persistidos em um banco SQLite local (`gastos.db`), então
continuam salvos mesmo depois de fechar a aplicação.

## Estrutura

```
gastos-residenciais/
├── backend/
│   └── GastosResidenciais.Api/
│       ├── Controllers/      -> Endpoints (Pessoas, Transacoes, Totais)
│       ├── Models/           -> Entidades (Pessoa, Transacao, TipoTransacao)
│       ├── Data/             -> DbContext (EF Core)
│       ├── DTOs/             -> Objetos de entrada/saída da API
│       └── Program.cs        -> Configuração da aplicação
└── frontend/
    └── src/
        ├── components/       -> CadastroPessoas, CadastroTransacoes, ConsultaTotais
        ├── api/               -> Chamadas à API (fetch)
        └── types/             -> Tipos TypeScript (espelham os DTOs)
```

## Como rodar o back-end

Pré-requisito: .NET 8 SDK instalado.

```bash
cd backend/GastosResidenciais.Api
dotnet restore
dotnet run
```

A API sobe em `http://localhost:5165` (Swagger disponível em
`http://localhost:5165/swagger`). O arquivo `gastos.db` é criado
automaticamente na primeira execução.

## Como rodar o front-end

Pré-requisito: Node.js 18+.

```bash
cd frontend
npm install
npm run dev
```

O front-end sobe em `http://localhost:5173` e já está configurado para
chamar a API em `http://localhost:5165` (ver `src/api/api.ts` caso precise
mudar a porta).

## Regras de negócio implementadas

- **Pessoas:** criação, listagem e deleção. Ao deletar uma pessoa, todas as
  suas transações são apagadas automaticamente (cascade delete configurado
  no `AppDbContext`).
- **Transações:** criação e listagem (sem edição/deleção, conforme
  especificação). Se a pessoa for menor de idade (idade < 18), a API rejeita
  a criação de transações do tipo Receita, permitindo apenas Despesa — essa
  validação também é refletida na interface (o botão "Receita" fica
  desabilitado quando a pessoa selecionada é menor de idade).
- **Totais:** lista todas as pessoas com total de receitas, despesas e saldo
  de cada uma, e ao final exibe o total geral (todas as pessoas somadas).

## Observação

Os pacotes NuGet (EF Core, Swashbuckle) e npm (React, Vite, Tailwind) não
puderam ser baixados neste ambiente de geração de código (sem acesso a
nuget.org), então o projeto não foi compilado/testado aqui — mas o código
está completo e pronto para rodar com `dotnet restore` / `npm install`
localmente, seguindo os passos acima.
