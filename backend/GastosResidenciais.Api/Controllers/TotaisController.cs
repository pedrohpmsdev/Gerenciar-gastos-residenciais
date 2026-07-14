using GastosResidenciais.Api.DTOs;
using GastosResidenciais.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace GastosResidenciais.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TotaisController : ControllerBase
{
    private readonly ITotaisService _totaisService;

    public TotaisController(ITotaisService totaisService)
    {
        _totaisService = totaisService;
    }

    /// <summary>
    /// Lista todas as pessoas com o total de receitas, despesas e saldo de cada uma,
    /// além do total geral (todas as pessoas somadas) ao final.
    /// GET /api/totais
    /// </summary>
    [HttpGet]
    public async Task<ActionResult<ConsultaTotaisDto>> Consultar()
    {
        var resultado = await _totaisService.ConsultarAsync();
        return Ok(resultado);
    }
}
