# FriendFace Web backend, in .NET

.NET CLI contains multiple project templates for making .NET applications.

If you use .NET conventions, you can achieve a lot of common tasks using very little code. Moreover, your code will be cohesive and decoupled.

## Project Setup

Let's lookup how .NET recommend we setup a minimal web api project.

https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api?view=aspnetcore-8.0&tabs=visual-studio-code

```bat
dotnet new web --name GradTraining.FriendFaceAPI
```

### Integrate the Web API project into our solution

```bat
dotnet sln add GradTraining.FriendFaceAPI/GradTraining.FriendFaceAPI.csproj
```

### Remove the common solution build properties

We can open `GradTraining.FriendFaceAPI\GradTraining.FriendFaceAPI.csproj` and remove the property group (as they are already defined in `Directory.Build.props`).

## Get your Web API project to Hello World

You will see that the default template creates a "Hello World!" output on the root endpoint. Open `GradTraining.FriendFaceAPI\Program.cs` to verify:

```cs
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/", () => "Hello World!");

app.Run();
```

Running the application will automatically discover that this route exists, and will start up a web server for us. We do not need to register it or configure it in any way, because .NET prefers "convention over configuration".

How do we run our application and handle a web request?

### Running the application

Run the following command:

```bat
dotnet run --project GradTraining.FriendFaceAPI
```

You will see the following on the terminal:

```
Building...
info: Microsoft.Hosting.Lifetime[14]
      Now listening on: http://localhost:5080
info: Microsoft.Hosting.Lifetime[0]
      Application started. Press Ctrl+C to shut down.
info: Microsoft.Hosting.Lifetime[0]
      Hosting environment: Development
info: Microsoft.Hosting.Lifetime[0]
      Content root path: <yourpath>\GradTraining\GradTraining.FriendFaceAPI     
info: Microsoft.Hosting.Lifetime[0]
      Application is shutting down...
```

The log line detailing "Now listening on: ..." will indicate the address and port we can access the application. You can configure this in `GradTraining.FriendFaceAPI\Properties\launchSettings.json`.

Visit http://localhost:5080 in your web browser; you should see the string `Hello World!` returned.

### Accept a web request

Press `CTRL` and `C` in the terminal to shutdown the webserver. Now we need to create a component which handles our own custom web request.

Make a file, `GreetingsController.cs` within a new "Controllers" folder:

```cs
using Microsoft.AspNetCore.Mvc;

namespace GradTraining.FriendFaceAPI.Controllers;

[ApiController]
[Route("[controller]")]
public class GreetingsController : ControllerBase
{
    [HttpGet]
    public ActionResult<string> GetGreeting()
    {
        return "Sup";
    }
}
```

The namespace `GradTraining.FriendFaceAPI.Controllers` follows the project folder structure by convention. In this case:

- `GradTraining` is the solution and root namespace.
- `FriendFaceAPI` is the name of the API project (such as `GradTraining.FriendFaceAPI.csproj`).
- `Controllers` corresponds to the folder where this file is located.

While not strictly required, this convention helps organise code clearly and allows for consistent naming across large projects. Visual Studio and .NET CLI tools typically auto-generate namespaces this way when adding files to folders (and warn when the convention is not followed).

The `[ApiController]` attribute tells ASP.NET Core that this class is a web API controller, so that it should be able to discover this class during its component scan.

The `[Route(controller)]` attribute on a class named `GreetingsController` specifies that this controller handles requests to the `/Greetings` path.

The `[HttpGet]` attribute indicates that the `GetGreeting()` method responds to HTTP GET requests.

Go back to the `Program.cs` and add the ability to automate controller mapping:

```cs
var builder = WebApplication.CreateBuilder(args);

// register controller services so ASP.NET can discover controller classes
builder.Services.AddControllers();

var app = builder.Build();

// enable routing to controller actions based on attributes like [Route] and [HttpGet]
app.MapControllers();
app.MapGet("/", () => "Hello World!");

app.Run();
```

Run the application like before, and you will now see that on visiting http://localhost:5080/Greetings in your web browser; you should see the string `Sup` returned.

## Add a parameterised endpoint

We'd like for the user to be able to provide input to us. For starters, let's pass arguments via the URL.

Add this method:

```cs
[HttpGet("{locale}")]
public ActionResult<string> LocalisedGreeting(string locale)
{
      if (locale == "fr")
      {
      return "Bonjour";
      }

      return "Hello";
}
```
Redeploy your API, and try visiting these URLs in your browser:

http://localhost:5080/Greetings/fr
http://localhost:5080/Greetings/en

## Add an endpoint that returns a data class as JSON

Make a new record, `Employee` within a new "Models" folder:

```cs
namespace GradTraining.FriendFaceAPI.Models;

public record Employee(string Name);
```

We have written this record type as a lightweight data model. Records automatically provide:
- An immutable `Name` property (get only).
- A constructor that sets `Name`.
- Value-based equality and built-in `ToString()` that will be useful for logging and debugging.

Note: this is not a Plain Old Class Object class (POCO), nor registered with the dependency injector.

We will use this to demonstrate how we can return a .NET object from a controller, and .NET will _serialise_ that object into a JSON string.

Add this endpoint to `GreetingController`:

```cs
[HttpGet("employee")]
public ActionResult<Employee> EmployeeOfTheMonth()
{
      var username = Environment.UserName;

      return new Employee(username);
}
```

This endpoint returns an `Employee` object, whose name is set to the username of your computer.  
Now redeploy, and visit:

http://localhost:5080/Greetings/employee

You should see a JSON object:

```json
{
  "name": "birch"
}
```

_Note: your browser may present a tree view of the JSON, rather than showing the raw string._

### How does .NET make the JSON?

The process of turning a .NET object into a JSON string is called "serialisation". APS.NET Core's convention is that if you return a C# object from a controller action, the framework automatically serialises it to JSON and sends it in the HTTP response.

When `AddControllers()` (or `AddMvc()`) is called on start up then the framework will register the necessary services to support JSON serialisation.  By default, `System.Text.Json` is used to serialise and deserialise JSON.

ASP.NET Core’s middleware detects that you're returning an object (e.g., Employee) and:

- Sets the `Content-Type`: application/json header.
- Serialises the object to JSON using the configured JSON serialiser.
- Writes it to the response body.

Now it's becoming evident how much boilerplate code we are freed from writing through the use of this framework.

## Accept a payload

So we can return JSON. Can we accept JSON as input, too?

```cs
[HttpPost("welcome")]
public ActionResult<string> Welcome([FromBody] Employee employee)
{
      return $"Welcome {employee.Name}!";
}
```

This endpoint accepts an Employee, inspects its name, and returns a string, greeting the employee by name.

We'll need something more powerful than the address bar of our web browser to test this.

```bash
curl 'http://localhost:5080/Greetings/welcome' \
-H 'Content-Type: application/json' \
-d '{
  "name": "Joshua Bloch"
}'
```

We'll need to run this curl command. It sends an HTTP POST request, with a JSON payload.

You may eventually use Postman to manage and save these requests. It is useful to get familiar with cUrl beforehand.

## Installing curl

`curl` is a UNIX utility that lets us send HTTP requests. We don't have `curl` installed by default. In fact, the default `cmd` shell on Windows doesn't support single-quoted strings, which it difficult to compose JSON arguments.

Now would be a good time to install a UNIX environment. Ideally [Windows Subsystem for Linux](https://docs.microsoft.com/en-us/windows/wsl/install-win10), otherwise Git for Windows: https://gitforwindows.org/

Git for Windows provides a good shell but only a basic terminal. We recommend [Microsoft Terminal](https://www.microsoft.com/en-us/p/windows-terminal-preview/9n0dx20hk701?activetab=pivot:overviewtab). You will need to upgrade Windows for this (use the installer in "System Requirements"), but it's worth it. Otherwise, [Cmder](https://cmder.app/) is a popular terminal.

### Once curl is installed

Assuming all's gone well, you should receive the output:

```
Welcome Joshua Bloch!
```

So, our API was able to deserialise the JSON string into a .NET object, and read its `Name `property.

## Separating concerns into services

Ideally, a Controller's job should be: receive inputs, send them to a service for processing, and return the outputs from the service.

This enables services to be composed together. For example "determine employee of the month" could be used as just one step in a larger process, like "generate company newsletter".

Let's make a new class, `EmployeeOfTheMonthService` into a new folder `Services`.

```cs
using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Services
{
    public class EmployeeOfTheMonthService
    {
        public Employee ComputeEmployeeOfTheMonth()
        {
            var username = Environment.UserName;

            return new Employee(username);
        }
    }
}
```

This encapsulates some of the business logic that previously we'd entrusted to `GreetingController.EmployeeOfTheMonth()`.

### Consuming the service

Update `GreetingsController.cs` to allow for injection of the service:

```cs
// add a reference to the service
private readonly EmployeeOfTheMonthService _employeeService;

// add to constructor to allow for injection (alternatively look at using primary constructor)
public GreetingsController(EmployeeOfTheMonthService employeeService)
{
      _employeeService = employeeService;
}

[HttpGet("employee")]
public ActionResult<Employee> EmployeeOfTheMonth()
{
      // update to use service
      return _employeeService.ComputeEmployeeOfTheMonth();
}
```

We need to register the service in the DI container via `Program.cs`:

```cs
builder.Services.AddTransient<EmployeeOfTheMonthService>();

// above must occur before calling Build()
var app = builder.Build();
```

Congratulations; you've successfully moved business logic out of the controller-layer and into a reusable service.

## Dependency Injection

We have used `AddTransient` so that a new instance is created for each request from the DI container. This is fine here because the service has no state (it is a lightweight, stateless service).

You can also use `AddScoped`, which will generate a new instance per HTTP request but allow the state to be shared across multiple components.

`AddSingleton` is for management of shared resources across the lifetime of the application (configuration, caching etc).

If you have a no-args constructor, or if every constructor argument is a service that has been registered so that the framework knows how to create: .NET's dependency injector will have everything it needs to construct your class.

What if your service class's constructor demands an argument that the DI couldn't possibly know how to provide?

Change your `EmployeeOfTheMonthService` to accept a boolean `formatNamesInUpperCase`; this will be a way to configure the service:

```cs
using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Services
{
    public class EmployeeOfTheMonthService
    {
        private readonly bool _formatNamesInUpperCase;

        public EmployeeOfTheMonthService(bool formatNamesInUpperCase)
        {
            _formatNamesInUpperCase = formatNamesInUpperCase;
        }

        public Employee ComputeEmployeeOfTheMonth()
        {
            var username = Environment.UserName;
            var formattedName = _formatNamesInUpperCase ? username.ToUpper() : username;

            return new Employee(formattedName);
        }
    }
}
```

ASP.NET couldn't possibly know what value of boolean we want to pass into the constructor of this service. It cannot be constructed by the dependency injector.

We need a way to manually register objects with the Inversion of Control Container.

### Registering a service manually

Modify `Program.cs`, and add this method to it:

```cs
builder.Services.AddTransient(
    _ => new EmployeeOfTheMonthService(formatNamesInUpperCase: true)
);
```

This tells the DI container:

      "When someone asks for an EmployeeOfTheMonthService, here’s how to create it."


We are constructing `EmployeeOfTheMonthService` ourselves, because we are the only person who knows what boolean it should be configured with.

Run your application, then try this curl command:

```bash
curl http://localhost:5080/Greetings/employee
```

The GreetingController should return uppercase output this time:

```json
{"name":"BIRCH"}
```

### Service declarations can rely on dependency injection

DI service declaration needn't be full-manual. Imagine if we needed to give a `Logger` to the `EmployeeOfTheMonthService`, and it happened that `Logger` was an object that ASP.NET could provide for us via Dependency Injection.

```cs
using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Services
{
    public class EmployeeOfTheMonthService(bool formatNamesInUpperCase,ILogger<EmployeeOfTheMonthService> logger)
    {
        private readonly bool _formatNamesInUpperCase = formatNamesInUpperCase;
        private readonly ILogger<EmployeeOfTheMonthService> _logger = logger;

        public Employee ComputeEmployeeOfTheMonth()
        {
            var username = Environment.UserName;
            var formattedName = _formatNamesInUpperCase ? username.ToUpper() : username;

            _logger.LogInformation("Selected employee of the month: {Name}", formattedName);

            return new Employee(formattedName);
        }
    }
}
```

Our service declaration could specify a parameter `Logger`, and ASP.NET would attempt to provide one to us automatically. It could then make use of that logger when constructing an `EmployeeOfTheMonthService`. We would need to retrieve that service if we wish to mix manually defined arguments:

```cs
builder.Services.AddTransient(serviceProvider =>
{
    var logger = serviceProvider.GetRequiredService<ILogger<EmployeeOfTheMonthService>>();
    var formatNamesInUpperCase = true; // manually defined

    return new EmployeeOfTheMonthService(formatNamesInUpperCase, logger);
});
```

Redeploy the application and attempt to use the endpoint again:

```bash
curl http://localhost:5080/Greetings/employee
```

You should see the log line added to the console:

```log
info: GradTraining.FriendFaceAPI.Services.EmployeeOfTheMonthService[0]
      Selected employee of the month: BIRCH
```

## Summary

You've now learned the basics of:

- ASP.NET Core Web API
      Creating controllers that respond to HTTP requests using `[HttpGet]`, `[HttpPost]`, etc.
- ASP.NET Core’s built-in Dependency Injection (IoC container)
      Registering and injecting services using AddTransient, AddScoped, AddSingleton, and resolving dependencies like ILogger<T>.
- Minimal setup via ASP.NET Core auto-wiring
      ASP.NET Core maps controllers automatically using conventions
- Model Binding and Serialisation
      Receiving JSON (`[FromBody]`) and returning C# objects as JSON (via System.Text.Json).
- Manual service registration with config or parameters
      Using factory methods to create services that require config values or injected dependencies.
- Invoking HTTP APIs via curl
      Testing your endpoints using tools like curl, with JSON request bodies and HTTP verbs.

Next: let's play with [databases](entity-framework.md)!
