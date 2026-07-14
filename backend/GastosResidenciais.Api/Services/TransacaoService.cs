using GastosResidenciais.Api.Data;
using GastosResidenciais.Api.DTOs;
using GastosResidenciais.Api.Exceptions;
using GastosResidenciais.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.Api.Services;

/// <summary>
/// Regras de negócio relacionadas a Transacao: criação e listagem.
/// Contém a regra de menor de idade só poder ter despesas.
/// </summary>
public class TransacaoService : ITransacaoService
{
    private readonly AppDbContext _context;

    public TransacaoService(AppDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Retorna as transações ordenadas pelas mais recentes, incluindo o nome da pessoa.
    /// </summary>
    public async Task<IEnumerable<TransacaoDto>> ListarAsync()
    {
        return await _context.Transacoes
            .Include(t => t.Pessoa)
            .OrderByDescending(t => t.Id)
            .Select(t => new TransacaoDto
            {
                Id = t.Id,
                Descricao = t.Descricao,
                Valor = t.Valor,
                Tipo = t.Tipo,
                PessoaId = t.PessoaId,
                PessoaNome = t.Pessoa!.Nome
            })
            .ToListAsync();
    }

    /// <summary>
    /// Valida e cria uma nova transação aplicando regras de negócio (ex: menor só despesa).
    /// </summary>
    public async Task<TransacaoDto> CriarAsync(CriarTransacaoDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Descricao))
            throw new RegraDeNegocioException("A descrição é obrigatória.");

        if (dto.Valor <= 0)
            throw new RegraDeNegocioException("O valor deve ser maior que zero.");

        var pessoa = await _context.Pessoas.FindAsync(dto.PessoaId);
        if (pessoa == null)
            throw new RegraDeNegocioException($"Não existe pessoa cadastrada com Id {dto.PessoaId}.");

        if (pessoa.EhMenorDeIdade && dto.Tipo == TipoTransacao.Receita)
            throw new RegraDeNegocioException("Pessoas menores de idade só podem ter transações do tipo despesa.");

        var transacao = new Transacao
        {
            Descricao = dto.Descricao.Trim(),
            Valor = dto.Valor,
            Tipo = dto.Tipo,
            PessoaId = dto.PessoaId
        };

        _context.Transacoes.Add(transacao);
        await _context.SaveChangesAsync();

        return new TransacaoDto
        {
            Id = transacao.Id,
            Descricao = transacao.Descricao,
            Valor = transacao.Valor,
            Tipo = transacao.Tipo,
            PessoaId = transacao.PessoaId,
            PessoaNome = pessoa.Nome
        };
    }
}
