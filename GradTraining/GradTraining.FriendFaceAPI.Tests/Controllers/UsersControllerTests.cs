using GradTraining.FriendFaceAPI.Controllers;
using GradTraining.FriendFaceAPI.Data;
using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Repositories;
using GradTraining.FriendFaceAPI.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GradTraining.FriendFaceAPI.Tests.Controllers;

public class UsersControllerTests
{
    [Fact]
    public void GetUsers_NoUsersInDatabase_ReturnsOkWithEmptyList()
    {
        // Arrange
        var options = new DbContextOptionsBuilder<FriendFaceContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        using var context = new FriendFaceContext(options);
        var controller = new UsersController(new UserService(new UserRepository(context)));

        // Act
        var result = controller.GetUsers();

        // Assert
        // An empty database should give 200 OK with an empty list, not null or an error.
        var okResult = Assert.IsType<OkObjectResult>(result.Result);
        // exactMatch: false because the value is a List<User>, which counts as an IEnumerable<User>.
        var returnedUsers = Assert.IsType<IEnumerable<User>>(okResult.Value, exactMatch: false);
        Assert.Empty(returnedUsers);
    }

    [Fact]
    public void GetUsers_UsersInDatabase_ReturnsOkWithAllUsers()
    {
        // Arrange
        var options = new DbContextOptionsBuilder<FriendFaceContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        using var context = new FriendFaceContext(options);

        // Seed the database directly, rather than through the controller,
        // so this test only depends on GetUsers working.
        context.Users.AddRange(
            new User { Username = "alice" },
            new User { Username = "bob" },
            new User { Username = "charlie" });
        context.SaveChanges();

        var controller = new UsersController(new UserService(new UserRepository(context)));

        // Act
        var result = controller.GetUsers();

        // Assert
        var okResult = Assert.IsType<OkObjectResult>(result.Result);
        var returnedUsers = Assert.IsType<IEnumerable<User>>(okResult.Value, exactMatch: false);

        // Compare the usernames, not just the count, so the test also catches
        // the wrong users being returned. Order isn't guaranteed, so sort first.
        var returnedUsernames = returnedUsers.Select(user => user.Username).Order();
        Assert.Equal(["alice", "bob", "charlie"], returnedUsernames);
    }

    [Fact]
    public void AddUser_ValidUsername_ReturnsOkWithUserAndSavesToDatabase()
    {
        // Arrange
        // A unique database name gives each test its own empty in-memory database,
        // so tests can't affect each other.
        var options = new DbContextOptionsBuilder<FriendFaceContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        using var context = new FriendFaceContext(options);
        var controller = new UsersController(new UserService(new UserRepository(context)));

        // Act
        var result = controller.AddUser("alice");

        // Assert
        // The endpoint should respond with 200 OK...
        var okResult = Assert.IsType<OkObjectResult>(result.Result);

        // ...with the created user in the response body...
        var returnedUser = Assert.IsType<User>(okResult.Value);
        Assert.Equal("alice", returnedUser.Username);

        // ...and the user should actually have been saved.
        var savedUser = Assert.Single(context.Users);
        Assert.Equal("alice", savedUser.Username);
    }

    // [Required] only rejects strings that are entirely whitespace, so usernames with
    // surrounding spaces get through. This test records that they are currently
    // saved exactly as sent, without trimming.
    [Theory]
    [InlineData("  alice")]
    [InlineData("alice  ")]
    [InlineData("  alice  ")]
    public void AddUser_UsernameWithLeadingOrTrailingSpaces_SavesUsernameUnchanged(string username)
    {
        // Arrange
        var options = new DbContextOptionsBuilder<FriendFaceContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        using var context = new FriendFaceContext(options);
        var controller = new UsersController(new UserService(new UserRepository(context)));

        // Act
        var result = controller.AddUser(username);

        // Assert
        var okResult = Assert.IsType<OkObjectResult>(result.Result);
        var returnedUser = Assert.IsType<User>(okResult.Value);
        Assert.Equal(username, returnedUser.Username);

        var savedUser = Assert.Single(context.Users);
        Assert.Equal(username, savedUser.Username);
    }
}