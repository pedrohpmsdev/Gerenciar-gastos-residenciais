namespace GastosResidenciais.Api.Models;

/// <summary>
/// Representa uma pessoa cadastrada no sistema de controle de gastos.
/// Cada pessoa pode ter várias transações associadas (relação 1:N).
/// </summary>
public class Pessoa
{
    /// <summary>
    /// Identificador único da pessoa, gerado automaticamente pelo banco.
    /// </summary>
    public int Id { get; set; }

    public string Nome { get; set; } = string.Empty;

    public int Idade { get; set; }

    /// <summary>
    /// Uma pessoa é considerada menor de idade quando possui menos de 18 anos.
    /// Regra de negócio usada para bloquear o cadastro de receitas para menores.
    /// </summary>
    public bool EhMenorDeIdade => Idade < 18;

    /// <summary>
    /// Navegação para as transações desta pessoa.
    /// Configurado no DbContext para deleção em cascata:
    /// ao remover a pessoa, todas as suas transações são removidas junto.
    /// </summary>
    public ICollection<Transacao> Transacoes { get; set; } = new List<Transacao>();
}
