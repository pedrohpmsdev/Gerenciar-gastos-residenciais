namespace GastosResidenciais.Api.Exceptions;

/// <summary>
/// Lançada quando uma regra de negócio é violada (ex: dados inválidos,
/// menor de idade tentando cadastrar receita). O middleware global
/// converte isso em uma resposta HTTP 400 (Bad Request).
/// </summary>
public class RegraDeNegocioException : Exception
{
    public RegraDeNegocioException(string message) : base(message)
    {
    }
}
