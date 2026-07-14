using GastosResidenciais.Api.Data;
using GastosResidenciais.Api.DTOs;
using GastosResidenciais.Api.Exceptions;
using GastosResidenciais.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.Api.Services;

/// <summary>
/// Regras de negócio relacionadas a Pessoa: criação, listagem e deleção.
/// O controller não acessa o AppDbContext diretamente — só este service.
/// </summary>
public class PessoaService : IPessoaService
{
    private readonly AppDbContext _context;

    public PessoaService(AppDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Retorna a lista de pessoas cadastradas, ordenadas por nome.
    /// </summary>
    public async Task<IEnumerable<PessoaDto>> ListarAsync()
    {
        return await _context.Pessoas
            .OrderBy(p => p.Nome)
            .Select(p => new PessoaDto { Id = p.Id, Nome = p.Nome, Idade = p.Idade })
            .ToListAsync();
    }

    /// <summary>
    /// Valida os dados e cria uma nova pessoa no banco.
    /// </summary>
    public async Task<PessoaDto> CriarAsync(CriarPessoaDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Nome))
            throw new RegraDeNegocioException("O nome é obrigatório.");

        if (dto.Idade < 0)
            throw new RegraDeNegocioException("A idade não pode ser negativa.");

        var pessoa = new Pessoa
        {
            Nome = dto.Nome.Trim(),
            Idade = dto.Idade
        };

        _context.Pessoas.Add(pessoa);
        await _context.SaveChangesAsync();

        return new PessoaDto { Id = pessoa.Id, Nome = pessoa.Nome, Idade = pessoa.Idade };
    }

    /// <summary>
    /// Remove a pessoa pelo Id; lança se não encontrada.
    /// </summary>
    public async Task DeletarAsync(int id)
    {
        var pessoa = await _context.Pessoas.FindAsync(id);
        if (pessoa == null)
            throw new RecursoNaoEncontradoException($"Pessoa com Id {id} não encontrada.");

        // O cascade delete configurado no AppDbContext cuida de apagar
        // as transações vinculadas a esta pessoa automaticamente.
        _context.Pessoas.Remove(pessoa);
        await _context.SaveChangesAsync();
    }
}
