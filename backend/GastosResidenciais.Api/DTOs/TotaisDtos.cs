namespace GastosResidenciais.Api.DTOs;

/// <summary>
/// Totais de receitas, despesas e saldo de uma pessoa específica.
/// </summary>
public class TotalPorPessoaDto
{
    public int PessoaId { get; set; }
    public string PessoaNome { get; set; } = string.Empty;
    public decimal TotalReceitas { get; set; }
    public decimal TotalDespesas { get; set; }
    public decimal Saldo => TotalReceitas - TotalDespesas;
}

/// <summary>
/// Resposta completa da consulta de totais: o total por pessoa
/// e o total geral (soma de todas as pessoas).
/// </summary>
public class ConsultaTotaisDto
{
    public List<TotalPorPessoaDto> PorPessoa { get; set; } = new();
    public decimal TotalGeralReceitas { get; set; }
    public decimal TotalGeralDespesas { get; set; }
    public decimal SaldoGeral => TotalGeralReceitas - TotalGeralDespesas;
}
