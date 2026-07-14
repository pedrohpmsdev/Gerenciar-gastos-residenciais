using GastosResidenciais.Api.DTOs;

namespace GastosResidenciais.Api.Services;

/// <summary>
/// Contrato do serviço de totais — retorna agregados por pessoa e gerais.
/// Implementado por `TotaisService`.
/// </summary>
public interface ITotaisService
{
    Task<ConsultaTotaisDto> ConsultarAsync();
}
