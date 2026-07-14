namespace GastosResidenciais.Api.DTOs;

/// <summary>
/// Dados recebidos para criar uma nova pessoa.
/// </summary>
public class CriarPessoaDto
{
    public string Nome { get; set; } = string.Empty;
    public int Idade { get; set; }
}

/// <summary>
/// Dados retornados ao listar pessoas.
/// </summary>
public class PessoaDto
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public int Idade { get; set; }
}
