using GastosResidenciais.Api.DTOs;
using GastosResidenciais.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace GastosResidenciais.Api.Controllers;

/// <summary>
/// Controller "magro": só traduz HTTP -> Service e Service -> HTTP.
/// Toda regra de negócio e validação vive em IPessoaService.
/// Exceções lançadas pelo service são tratadas pelo middleware global
/// (TratamentoDeExcecoesMiddleware), então não há try/catch aqui.
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class PessoasController : ControllerBase
{
    private readonly IPessoaService _pessoaService;

    public PessoasController(IPessoaService pessoaService)
    {
        _pessoaService = pessoaService;
    }

    /// <summary>
    /// Lista todas as pessoas cadastradas.
    /// GET /api/pessoas
    /// </summary>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<PessoaDto>>> Listar()
    {
        var pessoas = await _pessoaService.ListarAsync();
        return Ok(pessoas);
    }

    /// <summary>
    /// Cria uma nova pessoa. O Id é gerado automaticamente pelo banco.
    /// POST /api/pessoas
    /// </summary>
    [HttpPost]
    public async Task<ActionResult<PessoaDto>> Criar(CriarPessoaDto dto)
    {
        var pessoa = await _pessoaService.CriarAsync(dto);
        return CreatedAtAction(nameof(Listar), new { id = pessoa.Id }, pessoa);
    }

    /// <summary>
    /// Remove uma pessoa. Todas as transações vinculadas a ela são
    /// removidas automaticamente (cascade delete configurado no DbContext).
    /// DELETE /api/pessoas/{id}
    /// </summary>
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Deletar(int id)
    {
        await _pessoaService.DeletarAsync(id);
        return NoContent();
    }
}
