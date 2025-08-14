# Attributes in .NET

Attributes in .NET (C#) are metadata attached to code elements — such as classes, methods, properties, or parameters — that provide additional information or instructions.

They do not execute logic directly, but tools like the compiler, runtime, and libraries can read them via reflection and act accordingly.

It is worth looking up what reflection is in dotnet once you have gotten to the "Searching for Attribute files". It's also worth discussing with your mentor where and when you would/wouldn't use it.

```cs
[Obsolete]
public class MyOldClass
{
}
```

We've tagged this class as obsolete. Nothing actually directly happens; attributes don't run code. But an outsider (the developer, the compiler, or the program itself) can _search for code which has this attributed_. In this case, the compiler will show a warning if someone tries to use `MyOldClass`.

# Attributes type definitions

What does an attributed type definition look like?  
At its simplest:

```cs
public class ObsoleteAttribute : Attribute
{
}
```

Trivia:

- `Obsolete` is syntactic sugar for `ObsoleteAttribute`
  - You can use `[ObsoleteAttribute]` as the attribute (don't, as you can use `[Obsolete]`, the short form)
- It's a valid class too; you can implement it but you don't need to for this exercise

So far what we've seen is equally possible with a normal, empty interface. This is called a marker interface. For example:

```cs
public interface IDeprecated {}
public class OldClass : IDeprecated {}
```

### Attribute Usage

You can control where an attribute can be applied using the `[AttributeUsage]` attribute.

For example, you can put attributes in all sorts of places:

```cs
[Obsolete]
class Main {
  [Obsolete] public string MyValue {get;set;}
  [Obsolete]
  void Method() {
    var x = 1;
  }
}
```

You can control where an attribute can be applied using the `[AttributeUsage]` attribute.

```cs
[AttributeUsage(AttributeTargets.Method)]
public class MyAttribute : Attribute
{
}
```

This specifies that the attribute may only be applied to _methods_.

### Attribute Parameters

Attributes take arguments:

```cs
[Author("Rachel Kroll")]
public class Main
{
}
```

So we can ask "which classes have the Author attribute? And what value did they have?"

The above attribute can be created by specifying a constructor like so:

```cs
[AttributeUsage(AttributeTargets.Class)]
public class AuthorAttribute : Attribute
{
    public string Name { get; }

    public AuthorAttribute(string name)
    {
        Name = name;
    }
}
```

We can also have multiple named parameters:

```cs
[AttributeUsage(AttributeTargets.Class)]
public class CopyrightAttribute : Attribute
{
    public string Owner { get; set; }
    public string Date { get; set; }
}

[Copyright(
    Owner = "Scott Logic",
    Date = "2020-01-01"
)]
public class Proprietary
{
}
```

Side-note: we cannot use a real Date type here, because attributes may only take compile-time constants (primitives or strings initialised with constant expressions).

#### Retrieving attribute values

If you have a reference to the class which has an attribute, you can retrieve values from the attribute:

```cs
Type mainType = typeof(Main);

// check if the attribute is applied
if (Attribute.IsDefined(mainType, typeof(AuthorAttribute)))
{
    var authorAttr = (AuthorAttribute?)Attribute.GetCustomAttribute(mainType, typeof(AuthorAttribute));

    if (authorAttr != null)
    {
        string authorName = authorAttr.Name;
        Console.WriteLine($"Author: {authorName}");
    }
}
```

The more reflection we use, the less type-safety (and performance) we have. But it can enable programming styles that solve worse problems (maintainability).

## Searching for attribute classes

In .NET, we can use reflection to search for attributed classes by scanning through assemblies (the compiled .exe or .dll files) to find types decorated with a specific attribute:

```cs
// Get current assembly
var assembly = Assembly.GetExecutingAssembly();

// Find all types with [MyCustom] attribute
var attributedTypes = assembly
    .GetTypes()
    .Where(t => t.GetCustomAttributes(typeof(MyCustomAttribute), inherit: true).Any());

foreach (var type in attributedTypes)
{
    var attr = (MyCustomAttribute)Attribute.GetCustomAttribute(type, typeof(MyCustomAttribute))!;
    Console.WriteLine($"{type.Name} is attributed: {attr.Info}");
}
```

You can scan any loaded Assembly, not just the executing one.

You can limit this to specific namespaces (namespaces are how C# programs are organised) like so:

```cs
var targetNamespace = "Friendface.Attributes";
var assembly = Assembly.GetExecutingAssembly();

var attributedTypes = assembly
    .GetTypes()
    .Where(t =>
        t.Namespace == targetNamespace &&
        t.GetCustomAttributes(typeof(MyCustomAttribute), inherit: true).Any());

foreach (var type in attributedTypes)
{
    var attr = (MyCustomAttribute)Attribute.GetCustomAttribute(type, typeof(MyCustomAttribute))!;
    Console.WriteLine($"[{type.Namespace}] {type.Name} -> {attr.Info}");
}
```

You can also target the assemblies specifically, such as:

```cs
var assembly = typeof(MyCustomAttribute).Assembly;
```

## Exercise 1: list authors

- Make an `[Author]` attribute type
  - it should accept an author name as a parameter
  - it should target _types_ only (i.e. we can put it upon classes and interfaces)
- Make a couple of empty classes, put `[Author]` attributes on them
  - use a variety of names
  - these classes should be inside the namespace `GradTraining.Attributes`
- Scan the package `GradTraining.Attributes` for classes which are attributes with `[Author]`
- Lookup the names of each author
- Print each distinct author name

Sample output:

```
This program was brought to you by: [Lin Clark, Jessie Frazelle]!
```

The minimum deliverable is a class with a main function that prints author names to the console. This is a small program.

Better encapsulation would be a class which returns a set of strings. This would enable you to write a unit test which asserts on the contents.

## Component scan

Let's look at how attributes can enable entirely new programming styles.

```cs
[Component]
public class Task
{
    [Scheduled(1000)]
    public void SayHello()
    {
        Console.WriteLine("Hello");
    }
}
```

The programmer is trying to say "run `SayHello()` every 1000ms".

`[Component]` is just a marker to say "look for me when you're scanning for classes".

Naturally, nothing happens. It's gonna be _our job_ to create the infrastructure that finds `Task`, invokes `new Task()`, and runs `SayHello()` every second.

In this scenario, `[Component]` is a convention **we've** proposed, and it's loaded with some assumptions. We intend that your class should have a public no-args constructor.  
_Note: declaring **no constructor at all** auto-generates a public no-args constructor at compile-time_.

Likewise: the convention we propose with `[Scheduled]` is that you will put it on a public no-args method.

## Invoking a constructor reflectively

As before, we can find every class that's attributed with Component like so:

```cs
var assembly = typeof(ComponentAttribute).Assembly;
var attributedTypes = assembly
  .GetTypes()
  .Where(t =>
      t.Namespace == targetNamespace &&
      t.GetCustomAttributes(typeof(ComponentAttribute), inherit: true).Length != 0);

foreach (var type in attributedTypes)
{
  // we are now looping through every class that was found
}
```

We have a class (`Task`). How do we run `new Task()`?

```cs
var instance = Activator.CreateInstance(type);
```

We ask "do you have a public, no-args constructor?".  
If there's no constructor, `MissingMethodException` is thrown.  
If all's good: we invoke said constructor, to create a new instance of that class.

We don't know what class it was, so we are forced to bind it to the most vague type, `object`!

## Invoking a method reflectively

How could this `object` be useful to us? We don't know anything about it.

Let's sniff the object, to see what kind of stuff it can do.

```cs
var methods = type
    .GetMethods(BindingFlags.Public | BindingFlags.Instance)
    .Where(m => m.GetCustomAttribute<ScheduledAttribute>() is not null);

foreach (var method in methods)
{
  method.Invoke(instance, null);
}
```

If the method is attributed with `[Scheduled]`, then we know what to expect. This is a convention that we designed, so we're expecting it to be upon a public, no-args function.

We don't know the name of the method (`SayHello()`), so the syntax is a bit backwards. Instead of `instance.SayHello()`, we do `method.invoke(instance, null)`.

If all of our assumptions hold: then this should work just fine. Otherwise, exceptions can be thrown.

## Exercise 2: Run `[Scheduled]` methods every n milliseconds

.NET provides several ways to execute code on a recurring interval.
One commonly used option is `System.Timers.Timer`, which allows firing an event at regular intervals on a background thread.

Declare a class, "Task":

```cs
[Component]
public class Task
{
    [Scheduled(1000)]
    public void SayHello()
    {
        Console.WriteLine("Hello");
    }
}
```

Make two new class libraries:

- `GradTraining.Attributes.Product`
  - classes attributed with `[Component]` should reside here
- `GradTraining.Attributes.Framework`

  - classes which _discover_ components and _implement_ scheduling, should reside here

- Make a `ComponentAttribute` type
  - decide appopriate values for target and parameters
- Make a `ScheduledAttribute` type
  - decide appopriate values for target and parameters
- Make another `[Component]` class with another `[Scheduled]` method
  - which prints a different message
  - do not provide a numeric argument to this `[Scheduled]` attribute
    - instead research how to define a _default value_ in your attribute type
- Scan the assembly `GradTraining.Attributes.Product` for classes which are attributed with `[Component]`
- Scan each `[Component]` for methods attributed with `[Scheduled]`
- Invoke each `[Scheduled]` method every n milliseconds

Sample output:

```log
Hello!
Hello!
Hello!
```

The program will never terminate.

Test is not a focus of this exercise. The metaprogramming creates some test friction: typically a test would want to control how `Task` is created, so that it can supply a mock instead (and ask how many times its method was called). But changing anything about how `Task` is created would defeat the purpose of this program. So, this is not a good exercise to learn test practices on.

The minimum deliverable is a class with a main function that prints messages to the console forever (on a schedule). It's possible to do this in about 30 lines.

There are a lot of checked exceptions that can be thrown. Let's not focus our effort on exception handling; just get it out of the way.

### Extension task

If you've time, there's an opportunity here to practice general .NET programming and design patterns.

Revisit your exception handling. Should you continue on error? does the error indicate that a user is misusing your conventions, and is there advice you can give?

Decouple your code into cohesive units whose outputs can be more easily tested.  
A good unit would be a class/method which discovers components.

Feature discovery could be another unit. You could generalize feature-discoverers (of which a `[Scheduled]` method discoverer is just one), and feature-implementors (of which a `[Scheduled]` implementor is just one). Perhaps these would be coupled together in a "feature-handler".

Another example of a "feature" you could implement is `[RunOnce]` (i.e. immediately invoke this method once). It's simpler than `[Scheduled]`, and will be compatible if your generalization is successful.

A harder "feature" to implement is `[Profiled]`, which would mean "every time this is run, I want to know how many milliseconds it took to run it".  
This would need a careful design, because it cannot exist on its own; it only makes sense when combined with `[Scheduled]` or `[RunOnce]`.

## Dependency injection

So far we've boldly run `Console.WriteLine("Hello!");`, printing straight to the console. That's somewhat opinionated. What if the developer wants to log to a file, or suppress logging, or put timestamps on every message?

The developer may have a _standard way of logging_ that she wants us to use. How do we _invert the control_ so that outsiders decide how we do logging? How can outsiders give us our dependencies?

## Logger abstraction

First, we need an abstraction for a logger. Create this delegate:

```cs
public delegate void Logger(string message);
```

This creates a type named `Logger`, which represents any method that takes a single string parameter and returns void.

In .NET, `delegates` are first-class citizens (meaning its another out of the box type we can pass to any method like a string or integer) which are an object that holds a reference to a method. This makes them perfect for creating flexible, pluggable APIs. You don't need to implement an interface to use this logger - any compatible method or lambda can be assigned directly to it.

```cs
Logger logger;

// Method group
logger = Console.WriteLine;
logger = Console.Error.WriteLine;

// Lambda expression with custom behavior
logger = message => Console.WriteLine($"[{DateTime.Now}] {message}");

// Do-nothing logger
logger = message => { };

// Anonymous method (less common today, but valid)
logger = delegate(string message)
{
    Console.WriteLine("Anon logger: " + message);
};
```

A delegate is a concept that encompasses anonymous functions that you use lambdas as a shortcut syntax for (ie => {}). These lambdas are a type of programming concept called closures in general computing science.

Almost all the time you will be using delegates in client work is with lambdas but it's worth understanding what you can do with that.

Because the Logger delegate matches any method with the signature `void(string)`, it's extremely flexible. For instance, you can:

- Use existing methods without modifying them (e.g., `Console.WriteLine`)
- Pass in different logging strategies at runtime
- Unit test behavior without needing concrete classes

### Invert control

Now that we have a `Logger` delegate abstraction to implement against, let's invert the control of the `Task` class. The person _outside_ should tell us which `Logger` to use. They'll pass it into our constructor when they construct an instance of `Task`.

In other words, the `Task` class no longer hardcodes how logging is done (like using `Console.WriteLine` directly). Instead, it accepts a logging strategy as a dependency — this is `constructor injection`, a common pattern in .NET.

```cs
[Component]
public class Task
{
    private readonly Logger _logger;

    public Task(Logger logger)
    {
        _logger = logger;
    }

    [RunOnce]
    public void SayHello()
    {
        _logger("Hello!");
    }
}
```

Notice how we now use `_logger("Hello!");` instead of `Console.WriteLine("Hello!");`.

### Constructing `Task`

Recall that we've been using _reflection_ to construct `Task`.

```cs
Logger logger = Console.WriteLine;
var instance = Activator.CreateInstance(type, new object[] { logger });
```

We looked for a constructor which took no arguments. Then we invoked the constructor, passing in no arguments.

We'll need to recognise the more complicated situation: where your constructor has parameters.

```cs
Logger logger = Console.WriteLine;
var instance = Activator.CreateInstance(type, [logger])!;
```

We are now doing _dependency injection_. We (the dependency injector), from the outside, injected a `Logger` implementation into an instance of `Task`.

We arbitrarily decided that `Console.WriteLine` was our favourite implementation of `Logger`. We'll need to come up with a more complete solution for _registering dependencies with the injector_.

We also haven't solved the more general problem of "what about _every other possible constructor_?". That's a bigger problem that entails building and traversing a graph of dependencies. It's out-of-scope for any exercise we'll do here.

### Discovering `Logger` implementations

We can solve the problem we just created, using interfaces and more attributes.

```cs
public interface ILogger
{
    void Log(string message);
}

[Component]
public class ConsoleLogger : ILogger
{
    public void Log(string message) => Console.WriteLine(message);
}
```

As before, `[Component]` just means "discover me".

If our component scan discover this class, it can sniff it to discover that it `implements ILogger`.

So we'll register this implementation of `ILogger` with our "dependency injector".

### The dependency injector

Our "dependency injector" can be super simple.

```cs
var components = new Dictionary<Type, object>();
```

If we do a component scan, and discover a class which implements `ILogger`, we can register it with our "dependency injector":

```cs
components[typeof(ILogger)] = loggerImplementation;
```

Or if we do a component scan, and discover a class which _wants_ an implementation of `Logger`, we can check if our "dependency injector" has one yet:

```cs
if (components.ContainsKey(typeof(ILogger)))
{
    var loggerImplementation = (ILogger)components[typeof(ILogger)];
}
```

We're at the mercy of "what happens if I discover the classes in the wrong order"? That's a hard problem to solve generally (build a graph of dependencies, traverse the graph). That's not the focus of this lesson, so we can make it easier for ourselves.

## Exercise 3: dependency injection

Declare an interface, `ILogger`:

```cs
public interface ILogger
{
    void Log(string message);
}
```

Declare a class, `TaskWithDependencies`:

```cs
[Component]
public class TaskWithDependencies
{
    private readonly ILogger _logger;

    public TaskWithDependencies(ILogger logger)
    {
        _logger = logger;
    }

    [RunOnce]
    public void SayHello()
    {
        _logger.Log("Hello!");
    }
}
```

Continue to use the assembly conventions from Exercise 2 (separation of product and framework).

- Declare a class which implements `ILogger`
  - Attribute it with `[Component]`
  - It should print messages to console **prefixed with the current date and time**.
- Scan the assembly `GradTraining.Attributes.Product` for classes which are attributed with `[Component]`
  - Look for classes which have public no-args constructors
  - Construct instances of each such class
  - If the class implements the `ILogger` interface:
    - Register the `ILogger` with your "dependency injector" (put the constructed instance into a Dictionary)
- Restart the component scan
  - Look for classes which have a public 1-arg constructor which takes a `ILogger`
  - Construct an instance of each such class
    - Using a `ILogger` implementation retrieved from our "dependency injector"
  - Scan each such class for methods attributed with `[RunOnce]`
  - Invoke each such `[RunOnce]` method

Sample output:

```log
2020-01-06 12:00:00 Hello!
```

The focus of this task is inverting control, discovering classes that can be used as dependencies for other classes, and injecting dependencies where needed.

### Extension tasks

Write tests. If the framework allows users to _choose_ which assembly is scanned, then you can use a assembly of test classes. You can ensure that the only `ILogger` in the assembly, is one that the test can access in some way.

Think of an algorithm to avoid the "restart the component scan" step. It should be possible to do in one go, if you keep track of "what components have I discovered so far that I cannot construct yet".  
Test it by iterating through components in one direction, and confirm that it also works when iterating in the reverse direction.

## Summary

You have now seen behind the veil. What's often dismissed as "magic" in .NET development, is now in clear view. You have built a tiny version of ASP.NET, the application framework with which we will be building FriendFace.
