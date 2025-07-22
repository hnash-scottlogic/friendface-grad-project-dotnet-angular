# A Larger .NET Project

Let's explore how .NET tooling (the dotnet CLI and SDK) supports larger, modular applications.

## Solutions and Projects

.NET enables us to split a solution into projects. If we built a FriendFace backend solution, the core business logic could be one project. The web layer would be a different project, and would depend on that core. Microservices could be made, which would also depend on core.

The motivation for splitting our solution is release management. A developer can build/test just the parts she cares about. Whereas automation would undergo a more complete process: build all projects (in the right order), and package them for release.

Let's build our first solution.
Each module will contain a .NET exercise.

### Top level solution

Every .NET solution has its own folder with a `.sln` (solution) file inside it.

The root solution will live in a folder named `GradTraining`, with the following files:

```
GradTraining
├── .gitignore
└── GradTraining.sln
```

Let us create the initial solution:

```bat
mkdir GradTraining
cd GradTraining
dotnet new sln --name GradTraining
```

The `GradTraining.sln` should start like this:

```
Microsoft Visual Studio Solution File, Format Version 12.00
# Visual Studio Version 17
VisualStudioVersion = 17.0.31903.59
MinimumVisualStudioVersion = 10.0.40219.1
Global
	GlobalSection(SolutionConfigurationPlatforms) = preSolution
		Debug|Any CPU = Debug|Any CPU
		Release|Any CPU = Release|Any CPU
	EndGlobalSection
	GlobalSection(SolutionProperties) = preSolution
		HideSolutionNode = FALSE
	EndGlobalSection
EndGlobal
```

Take a copy of the contents from [this template](https://github.com/github/gitignore/blob/main/Dotnet.gitignore) to populate your local `.gitignore`, to ignore all the project files that `dotnet.exe` will create.

### Solution with child project

The empty solution is fun, but hold onto your seats — we're about to put a child project inside it.

Let's make a project "GradTraining.Attributes" (this will house a future .NET exercise):

```
GradTraining
├── GradTraining.Attributes
│   └── GradTraining.Attributes.csproj
├── .Attributes
└── GradTraining.sln
```

#### Create child project

Setup `GradTraining.Attributes/GradTraining.Attributes.csproj` as a new child project in our solution like so:

```bat
dotnet new classlib --name GradTraining.Attributes
```

We are using a convention that the project name `GradTraining.Attributes` is a child of the solution namespace `GradTraining`, and that the default root namespace will be taken from the project name should we not specify it in the csproj file.

#### Update the parent solution

We need to setup the parent-child relationship in `GradTraining.sln` (the root solution):

```bat
dotnet sln add GradTraining.Attributes/GradTraining.Attributes.csproj
```

This allows us to run build commands on the parent solution and to build all the projects.  You should see a reference to the project in the `GradTraining.sln`:

```
Project("{FAE04EC0-301F-11D3-BF4B-00C04F79EFBC}") = "GradTraining.Attributes", "GradTraining.Attributes\GradTraining.Attributes.csproj", "{9DA610A4-A959-4F7F-9E27-5DDC978031CE}"
```

You will also see a reference to the project guids for solution build configurations:

```
GlobalSection(ProjectConfigurationPlatforms) = postSolution
    {9DA610A4-A959-4F7F-9E27-5DDC978031CE}.Debug|Any CPU.ActiveCfg = Debug|Any CPU
    {9DA610A4-A959-4F7F-9E27-5DDC978031CE}.Debug|Any CPU.Build.0 = Debug|Any CPU
    {9DA610A4-A959-4F7F-9E27-5DDC978031CE}.Release|Any CPU.ActiveCfg = Release|Any CPU
    {9DA610A4-A959-4F7F-9E27-5DDC978031CE}.Release|Any CPU.Build.0 = Release|Any CPU
EndGlobalSection
```

## .NET test libraries

Eventually we'll want to write unit tests for the projects in our solution. We need libraries for that (for unit testing, assertions and mocking).

We also want to ensure that all projects in the solution agree to use the same versions of the libraries. This makes it easy to keep our dependencies up-to-date, and ensures that if problems are found or fixes introduced in a version of a library, we know that it affects all of our projects equally.

This is a strength of dotnet multi-project solutions. We can propose standard versions in the root solution, and children can subscribe to those standards if they wish.

### Set common build properties

Run the following command to create a top level `Directory.Build.props` file:

```bat
dotnet new buildprops
```

We can use this file to setup default build properties for all our sub projects.  For example, use the following content to make all projects use .NET8 by default with implicit usings and nullable features:

```xml
<Project>
  <!-- See https://aka.ms/dotnet/msbuild/customize for more details on customizing your build -->
  <PropertyGroup>
    <TargetFramework>net8.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
  </PropertyGroup>
</Project>
```

We can then remove these settings from `GradTraining.Attributes.csproj` to use the solution specified properties. Alternatively, we can override the solution-wide properties for specific projects by including them in the csproj file.

### Set common package properties

We can also enable [Central Package Management](https://learn.microsoft.com/en-us/nuget/consume-packages/Central-Package-Management) so that subprojects alias the common and consistent version of third party packages. Create a `Directory.packages.props` file in the solution folder with the following content:

```xml
<Project>
  <PropertyGroup>
    <ManagePackageVersionsCentrally>true</ManagePackageVersionsCentrally>
  </PropertyGroup>
</Project>
```

### Add unit test project and migrate packages to `Directory.packages.props`

Let us create a test project to see how we can migrate to solution-wide properties and dependencies. Run the following to add a unit test project for the Attributes project:

```bat
dotnet new xunit --name GradTraining.Attributes.Tests
```

You should see the following on the terminal:

```
The template "xUnit Test Project" was created successfully.
```

You will likely see errors too as the default template will clash with our solution-wide properties:

```
Determining projects to restore...
<your-folder>\GradTraining\GradTraining.Attributes.Tests\GradTraining.Attributes.Test
s.csproj : error NU1008: Projects that use central package version management should not define the vers
ion on the PackageReference items but on the PackageVersion items: coverlet.collector;Microsoft.NET.Test
.Sdk;xunit;xunit.runner.visualstudio.
  Failed to restore <your-folder>\GradTraining\GradTraining.Attributes.Tests\GradTraining.Attributes.Tests.csproj (in 43 ms).
Restore failed.
Post action failed.
Manual instructions: Run 'dotnet restore'
```

Go to the new csproj file at `GradTraining.Attributes.Tests\GradTraining.Attributes.Tests.csproj`.  You should see content similar to:

```xml
<Project Sdk="Microsoft.NET.Sdk">

  <PropertyGroup>
    <TargetFramework>net8.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>

    <IsPackable>false</IsPackable>
    <IsTestProject>true</IsTestProject>
  </PropertyGroup>

  <ItemGroup>
    <PackageReference Include="coverlet.collector" Version="6.0.0" />
    <PackageReference Include="Microsoft.NET.Test.Sdk" Version="17.8.0" />
    <PackageReference Include="xunit" Version="2.5.3" />
    <PackageReference Include="xunit.runner.visualstudio" Version="2.5.3" />
  </ItemGroup>

  <ItemGroup>
    <Using Include="Xunit" />
  </ItemGroup>

</Project>
```

We can remove the 3 properties we have set in `Directory.Build.props`:

```xml
<TargetFramework>net8.0</TargetFramework>
<ImplicitUsings>enable</ImplicitUsings>
<Nullable>enable</Nullable>
```

We can also migrate the packages to `Directory.packages.props` and then update the csproj to reference the packages.

First, copy over the `<ItemGroup>` block to `Directory.packages.props` and then update all the `PackageReference` elements to `PackageVersion`.  Your `Directory.packages.props` should now look like this (use the versions from the csproj file):

```xml
<Project>
  <PropertyGroup>
    <ManagePackageVersionsCentrally>true</ManagePackageVersionsCentrally>
  </PropertyGroup>
  <ItemGroup>
    <PackageVersion Include="coverlet.collector" Version="6.0.0" />
    <PackageVersion Include="Microsoft.NET.Test.Sdk" Version="17.8.0" />
    <PackageVersion Include="xunit" Version="2.5.3" />
    <PackageVersion Include="xunit.runner.visualstudio" Version="2.5.3" />
  </ItemGroup>
</Project>
```

Next we can remove the version attributes from the csproj:

```xml
<Project Sdk="Microsoft.NET.Sdk">

  <PropertyGroup>
    <!-- remove these 3 -->
    <!--<TargetFramework>net8.0</TargetFramework>-->
    <!--<ImplicitUsings>enable</ImplicitUsings>-->
    <!--<Nullable>enable</Nullable>-->

    <IsPackable>false</IsPackable>
    <IsTestProject>true</IsTestProject>
  </PropertyGroup>

  <ItemGroup>
    <PackageReference Include="coverlet.collector" />
    <PackageReference Include="Microsoft.NET.Test.Sdk" />
    <PackageReference Include="xunit" />
    <PackageReference Include="xunit.runner.visualstudio" />
  </ItemGroup>

  <ItemGroup>
    <Using Include="Xunit" />
  </ItemGroup>

</Project>
```

Add the test project to our solution:

```bat
dotnet sln add GradTraining.Attributes.Tests/GradTraining.Attributes.Tests.csproj
```

## Test-drive

Let's package our empty project, and see if anything goes bang.

```bat
dotnet pack
```

Look within `GradTraining\GradTraining.Attributes\bin` for the package.  You should see:

```
Release
├── net8.0
│   └── GradTraining.Attributes.deps.json
│   ├── GradTraining.Attributes.dll
│   └── GradTraining.Attributes.pdb
└── GradTraining.Attributes.1.0.0.nupkg
```

Let us run the unit tests to confirm that the tests build and run:

```bat
dotnet test
```

You should see a line in green (confirming all tests pass!):

```
Passed!  - Failed:     0, Passed:     1, Skipped:     0, Total:     1, Duration: < 1 ms - GradTraining.Attributes.Tests.dll (net8.0)
```

## Summary

We've now organised our code into a multi-project .NET solution. At present there's no benefit compared to a single-project solution, but we have a good place to put any future projects that we create.

Moreover, we can ensure that all projects agree to use the same version of .NET, and align them to use the same versions of libraries like XUnit.

Multi-project .NET solutions make most sense when all projects are logically part of the same product, and are "released" together.

## Next

You've completed the dotnet task! Make a PR with what you have achieved. Leave the Attributes project in as you may need it for an extension task.
