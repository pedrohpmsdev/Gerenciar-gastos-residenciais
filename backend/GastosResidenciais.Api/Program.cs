using System.Text.Json.Serialization;
using GastosResidenciais.Api.Data;
using GastosResidenciais.Api.Middleware;
using GastosResidenciais.Api.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Controllers (padrão MVC de API).
// Enums são serializados como texto (ex.: "Receita"/"Despesa") em vez de número,
// para o JSON ficar legível e alinhado com os tipos do front-end.
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
    });

// Swagger, útil para testar a API manualmente durante o desenvolvimento
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Banco SQLite: os dados ficam salvos em um arquivo local (gastos.db),
// então persistem mesmo depois de fechar a aplicação.
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")
                       ?? "Data Source=gastos.db"));

// Services: cada interface aponta para sua implementação concreta.
// AddScoped = uma instância nova por requisição HTTP (mesmo ciclo de vida do AppDbContext).
builder.Services.AddScoped<IPessoaService, PessoaService>();
builder.Services.AddScoped<ITransacaoService, TransacaoService>();
builder.Services.AddScoped<ITotaisService, TotaisService>();

// CORS liberado para o front-end React (rodando em outra porta) conseguir chamar a API.
const string CorsPolicy = "FrontendPolicy";
builder.Services.AddCors(options =>
{
    options.AddPolicy(CorsPolicy, policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// Garante que o banco e as tabelas existem ao iniciar a aplicação.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Fica antes de tudo no pipeline para conseguir capturar exceções
// lançadas por qualquer middleware/controller que rode depois dele.
app.UseMiddleware<TratamentoDeExcecoesMiddleware>();

app.UseCors(CorsPolicy);
app.UseAuthorization();
app.MapControllers();

app.Run();
