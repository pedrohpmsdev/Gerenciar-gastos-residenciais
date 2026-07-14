namespace GastosResidenciais.Api.Exceptions;

/// <summary>
/// Lançada quando um recurso buscado por Id não existe (ex: deletar uma
/// pessoa com Id inexistente). O middleware global converte isso em uma
/// resposta HTTP 404 (Not Found).
/// </summary>
public class RecursoNaoEncontradoException : Exception
{
    public RecursoNaoEncontradoException(string message) : base(message)
    {
    }
}
