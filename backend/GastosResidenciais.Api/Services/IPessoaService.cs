using GastosResidenciais.Api.DTOs;

namespace GastosResidenciais.Api.Services;

/// <summary>
/// Contrato do service de Pessoas. O controller depende desta interface,
/// não da classe concreta — assim é possível trocar a implementação
/// (ex: em testes, usando um mock) sem alterar o controller.
/// </summary>
public interface IPessoaService
{
    Task<IEnumerable<PessoaDto>> ListarAsync();
    Task<PessoaDto> CriarAsync(CriarPessoaDto dto);
    Task DeletarAsync(int id);
}
