using GastosResidenciais.Api.DTOs;

namespace GastosResidenciais.Api.Services;

/// <summary>
/// Contrato do service de Transações — define operações de listagem e criação.
/// Implementado por `TransacaoService` e usado pelo controller.
/// </summary>
public interface ITransacaoService
{
    Task<IEnumerable<TransacaoDto>> ListarAsync();
    Task<TransacaoDto> CriarAsync(CriarTransacaoDto dto);
}
