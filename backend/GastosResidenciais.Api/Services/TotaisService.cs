using GastosResidenciais.Api.Data;
using GastosResidenciais.Api.DTOs;
using GastosResidenciais.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.Api.Services;

public class TotaisService : ITotaisService
{
    private readonly AppDbContext _context;

    public TotaisService(AppDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Calcula e retorna os totais por pessoa e os totais gerais de receitas/despesas.
    /// </summary>
    public async Task<ConsultaTotaisDto> ConsultarAsync()
    {
        var pessoas = await _context.Pessoas
            .Include(p => p.Transacoes)
            .OrderBy(p => p.Nome)
            .ToListAsync();

        var porPessoa = pessoas.Select(p => new TotalPorPessoaDto
        {
            PessoaId = p.Id,
            PessoaNome = p.Nome,
            TotalReceitas = p.Transacoes.Where(t => t.Tipo == TipoTransacao.Receita).Sum(t => t.Valor),
            TotalDespesas = p.Transacoes.Where(t => t.Tipo == TipoTransacao.Despesa).Sum(t => t.Valor)
        }).ToList();

        return new ConsultaTotaisDto
        {
            PorPessoa = porPessoa,
            TotalGeralReceitas = porPessoa.Sum(p => p.TotalReceitas),
            TotalGeralDespesas = porPessoa.Sum(p => p.TotalDespesas)
        };
    }
}
