using GradTraining.FriendFaceAPI.Services;

var builder = WebApplication.CreateBuilder(args);

// register controller services so ASP.NET can discover controller classes
builder.Services.AddControllers();
builder.Services.AddTransient(serviceProvider =>
{
    var logger = serviceProvider.GetRequiredService<ILogger<EmployeeOfTheMonthService>>();
    var formatNamesInUpperCase = true;

    return new EmployeeOfTheMonthService(formatNamesInUpperCase, logger);

});

var app = builder.Build();

// enable routing to controller actions based on attributes like [Route] and [HttpGet]
app.MapControllers();
app.MapGet("/", () => "Hello World!");

app.Run();