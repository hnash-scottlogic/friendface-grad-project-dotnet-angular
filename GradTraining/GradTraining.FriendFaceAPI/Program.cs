using GradTraining.FriendFaceAPI.Services;
using GradTraining.FriendFaceAPI.Repositories;
using Microsoft.EntityFrameworkCore;
using Pomelo.EntityFrameworkCore.MySql.Infrastructure;
using GradTraining.FriendFaceAPI.Data;

var builder = WebApplication.CreateBuilder(args);
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddControllers();
builder.Services.AddScoped<IUserRepository, UserRepository>();
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddTransient(serviceProvider =>
{
    var logger = serviceProvider.GetRequiredService<ILogger<EmployeeOfTheMonthService>>();
    var formatNamesInUpperCase = true;

    return new EmployeeOfTheMonthService(formatNamesInUpperCase, logger);
});

builder.Services.AddDbContext<FriendFaceContext>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString)));

builder.Services.AddSwaggerGen(options =>
{
    options.EnableAnnotations();
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.MapControllers();
app.MapGet("/", () => "Hello World!");

app.Run();