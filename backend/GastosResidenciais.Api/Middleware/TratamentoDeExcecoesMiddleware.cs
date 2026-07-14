using System.Text.Json;
using GastosResidenciais.Api.Exceptions;

namespace GastosResidenciais.Api.Middleware;

/// <summary>
/// Middleware que envolve toda requisição e captura exceções lançadas
/// pelos Services, convertendo cada tipo em uma resposta HTTP apropriada.
/// Evita repetir try/catch em cada método de cada controller — equivalente
/// aos Exception Filters do NestJS (ex: um @Catch() global).
/// </summary>
public class TratamentoDeExcecoesMiddleware
{
    // RequestDelegate representa "o próximo passo do pipeline" — o próximo
    // middleware, ou, no fim da cadeia, o controller em si.
    private readonly RequestDelegate _proximo;
    private readonly ILogger<TratamentoDeExcecoesMiddleware> _logger;

    public TratamentoDeExcecoesMiddleware(RequestDelegate proximo, ILogger<TratamentoDeExcecoesMiddleware> logger)
    {
        _proximo = proximo;
        _logger = logger;
    }

    /// <summary>
    /// Todo middleware precisa de um método InvokeAsync (ou Invoke) —
    /// é o que o ASP.NET chama automaticamente para cada requisição.
    /// </summary>
    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            // Deixa a requisição seguir para o resto do pipeline (outros
            // middlewares e, no fim, o controller). Se nada der erro,
            // este middleware não faz mais nada além de repassar adiante.
            await _proximo(context);
        }
        catch (RegraDeNegocioException ex)
        {
            await EscreverResposta(context, StatusCodes.Status400BadRequest, ex.Message);
        }
        catch (RecursoNaoEncontradoException ex)
        {
            await EscreverResposta(context, StatusCodes.Status404NotFound, ex.Message);
        }
        catch (Exception ex)
        {
            // Qualquer outra exceção não prevista é um erro inesperado (bug):
            // logamos o detalhe completo no servidor, mas não expomos
            // detalhes internos para quem chamou a API.
            _logger.LogError(ex, "Erro não tratado ao processar a requisição.");
            await EscreverResposta(context, StatusCodes.Status500InternalServerError, "Ocorreu um erro inesperado.");
        }
    }

    private static async Task EscreverResposta(HttpContext context, int statusCode, string mensagem)
    {
        context.Response.ContentType = "application/json";
        context.Response.StatusCode = statusCode;

        var corpo = JsonSerializer.Serialize(new { erro = mensagem });
        await context.Response.WriteAsync(corpo);
    }
}
