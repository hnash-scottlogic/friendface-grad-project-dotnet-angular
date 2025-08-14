# Entity Framework Core

Let's give our backend a database to talk to.

The .NET ecosystem includes `Entity Framework Core` (EF Core), which is an Object-Relational Mapper (ORM) for .NET.

It allows you to work with databases using C# objects, without writing SQL queries manually.

The idea behind EF Core is that your code reads as if there’s no database at all, and you're just working with plain C# classes.

Moreover, your code becomes database-agnostic, so you can switch between different database providers (SQL Server, MySQL, MariaDB, PostgreSQL, SQLite, etc.) without rewriting your data access logic.

## Installing a database

See [MySQL instructions for Java task](spring-data.md#installing-a-database).  Alternatively, you can replicate using docker (use an appropriate password):

If using Docker install following [these instructions](https://scottlogic.atlassian.net/wiki/spaces/ITSupport/pages/3853615116/Docker+Desktop).

```bash
docker run -d \
  --name mariadb \
  -e MARIADB_ROOT_PASSWORD=SuperSecurePassword123! \
  -e MARIADB_DATABASE=friendface \
  -e MARIADB_CHARSET=utf8mb4 \
  -e MARIADB_COLLATION=utf8mb4_unicode_ci \
  -p 3306:3306 \
  mariadb:latest
```

Connect with the password we used above:

```bash
docker exec -it mariadb mariadb -uroot -p
```

Create the database and tables:
```sql
USE friendface;

CREATE TABLE users (
  username VARCHAR(50) NOT NULL PRIMARY KEY
);

INSERT INTO users (username) VALUES ('frodo'), ('sam');
```

We'll now have to setup our .NET application to connect to the database, so that it can attempt to retrieve this data.

## Install Entity Framework Packages

We need to add `Entity Framework` and a good `MySQL` connector package to our project. We are specifing the version here as without it the versions for dotnet 9 will be installed and not work for us (as of 14/8/25):

```bat
cd GradTraining.FriendFaceAPI
dotnet add package Microsoft.EntityFrameworkCore -v 8.0.3
dotnet add package Pomelo.EntityFrameworkCore.MySql -v 8.0.3
```

The first package, `Microsoft.EntityFrameworkCore`, provides features that allow your application to access a database using familiar C# programming styles. Specifically, it enables the use of LINQ queries, entity tracking, migrations, and model validation.

`Entity Framework Core` is abstract — it doesn't care which specific database you're using. Instead, it delegates to a database provider, a plugin that knows how to translate EF Core commands into dialect-specific SQL.

Since we're using MariaDB, we install the popular provider `Pomelo.EntityFrameworkCore.MySql`. This library implements EF Core’s required interfaces for interacting with MariaDB and MySQL databases.

### Create data model and database context classes

We will create a POCO class representing rows in our `Users` data table. We will create an autoproperty for its only field `username`, and place this class within our "Models" folder:
*If you're unsure what an autoproperty is, now is a great time to investigate and find out*

```cs
using System.ComponentModel.DataAnnotations;

namespace GradTraining.FriendFaceAPI.Models;

[Table("users")]
public class User
{
    [Key]
    public string Username { get; set; } = string.Empty;
}

```

We will create a data context for the database, within a new "Data" folder. Add an autoproperty for the `Users` table by using the `DbSet<User>` type:

```cs
using Microsoft.EntityFrameworkCore;
using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Data;

public class FriendFaceContext : DbContext
{
    public FriendFaceContext(DbContextOptions<FriendFaceContext> options) : base(options) { }

    public DbSet<User> Users { get; set; } = null!;
}
```

`DbSet<User>` represents a collection of `User` entities, mapped to a table. It's how you query and save `User` objects to the database.

Initialise the context in our `Program.cs`. First, add these using statements at the top of the file:

```cs
using Microsoft.EntityFrameworkCore;
using Pomelo.EntityFrameworkCore.MySql.Infrastructure;
using GradTraining.FriendFaceAPI.Data;
```

Add the database context to our builder (before `builder.Build()` is called) using [DbContext](https://learn.microsoft.com/en-us/ef/core/dbcontext-configuration/):

*It is worthwhile to read about and gain an understanding of what DbContext is before proceeding*

```cs
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

builder.Services.AddDbContext<FriendFaceContext>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString)));
```

### Configure database connection

We need to provide some configuration so that your ASP.NET Core application knows how to connect to the MariaDB database.

In your Web API project, open the file `appsettings.json` and add a connection string (verify against your installation, including the password!):

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "server=localhost;port=3306;database=friendface;user=root;password=SuperSecurePassword123!"
  }
}
```

_Note_ Make sure you do not commit passwords or other sensitive information to version control. You can override the connection string using user secrets, environment variables, or appsettings.Development.json (excluded via .gitignore).

## Define a controller

Similar to GreetingsController, but let's express a dependency on `FriendFaceContext`. ASP.NET will inject an auto-generated implementation of `FriendFaceContext` into our `UsersController`'s constructor:

```cs
using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Data;
using Microsoft.AspNetCore.Mvc;

namespace GradTraining.FriendFaceAPI.Controllers;

[ApiController]
[Route("[controller]")]
public class UsersController(FriendFaceContext friendFaceContext) : ControllerBase
{
    private readonly FriendFaceContext _friendFaceContext = friendFaceContext;

    [HttpGet]
    public ActionResult<IEnumerable<User>> GetUsers()
    {
        return Ok(_friendFaceContext.Users.ToList());
    }
}
```

Visit http://localhost:5080/Users in your web browser.

You should see a JSON list returned, documenting our two hobbits.

```json
[{"username":"frodo"},{"username":"sam"}]
```

## View the generated SQL

We just saw that Entity Framework just queried our database, but we didn't see what SQL query it used to do so. Let's get more detail on what it's doing. View the output of the service on the terminal. You should see:

```log
info: Microsoft.EntityFrameworkCore.Database.Command[20101]
      Executed DbCommand (13ms) [Parameters=[], CommandType='Text', CommandTimeout='30']
      SELECT `u`.`Username`
      FROM `users` AS `u`
```

## Reading an Entity Framework error message

You could receive any number of exceptions. In our debug build they will be exposed on the endpoint (so you will see them via the browser requests). These will also log in the terminal session.

Try to replicate some errors to have visibility on how they will be shown. Any of these should provide an error should you redeploy the app and attempt to access the `GET /Users` request:

- Change the connection details (invalid password, port etc).
- Shutdown the SQL server.
- Remove the `[Table]` or `[Key]` annotations from the `User` class.
- Remove the context initialisation from `Program.cs`.

Now lets move on to implementing the [Swagger Front-End](swagger-dotnet.md)