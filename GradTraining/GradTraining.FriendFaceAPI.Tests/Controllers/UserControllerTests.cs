using GradTraining.FriendFaceAPI.Controllers;
using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Services;
using Microsoft.AspNetCore.Mvc;
using Moq;

namespace GradTraining.FriendFaceAPI.Tests.Controllers;

// These tests only cover API concerns: which service method the controller calls,
// and what HTTP result it returns. The service is mocked, so no business logic or
// database code runs here; that is covered by UserServiceTests.
public class UserControllerTests
{
    private readonly Mock<IUserService> _userServiceMock = new();
    private readonly UserController _controller;

    // xUnit creates a new instance of this class for every test,
    // so each test gets a fresh mock and controller.
    public UserControllerTests()
    {
        _controller = new UserController(_userServiceMock.Object);
    }

    [Fact]
    public void GetUsers_ServiceReturnsNoUsers_ReturnsOkWithEmptyList()
    {
        // Arrange
        _userServiceMock.Setup(service => service.GetUsers()).Returns([]);

        // Act
        var result = _controller.GetUsers();

        // Assert
        // No users should give 200 OK with an empty list, not null or an error.
        var okResult = Assert.IsType<OkObjectResult>(result.Result);
        var returnedUsers = Assert.IsType<IEnumerable<User>>(okResult.Value, exactMatch: false);
        Assert.Empty(returnedUsers);
    }

    [Fact]
    public void GetUsers_ServiceReturnsUsers_ReturnsOkWithThoseUsers()
    {
        // Arrange
        List<User> users =
        [
            new User { Username = "alice" },
            new User { Username = "bob" },
            new User { Username = "charlie" },
        ];
        _userServiceMock.Setup(service => service.GetUsers()).Returns(users);

        // Act
        var result = _controller.GetUsers();

        // Assert
        // The controller should pass the service's users straight into the response body.
        var okResult = Assert.IsType<OkObjectResult>(result.Result);
        Assert.Same(users, okResult.Value);
        _userServiceMock.Verify(service => service.GetUsers(), Times.Once);
    }

    [Fact]
    public void AddUser_ValidUsername_CallsServiceAndReturnsOkWithCreatedUser()
    {
        // Arrange
        var createdUser = new User { Username = "alice" };
        _userServiceMock.Setup(service => service.AddUser("alice")).Returns(createdUser);

        // Act
        var result = _controller.AddUser("alice");

        // Assert
        // The endpoint should respond with 200 OK...
        var okResult = Assert.IsType<OkObjectResult>(result.Result);

        // ...with the user the service created in the response body...
        Assert.Same(createdUser, okResult.Value);

        // ...and should have asked the service to add exactly that username, once.
        _userServiceMock.Verify(service => service.AddUser("alice"), Times.Once);
        _userServiceMock.VerifyNoOtherCalls();
    }

    [Fact]
    public void DeleteUser_UserExists_ReturnsNoContent()
    {
        // Arrange
        _userServiceMock.Setup(service => service.DeleteUser(1)).Returns(true);

        // Act
        var result = _controller.DeleteUser(1);

        // Assert
        // 204 No Content: the delete worked and there is nothing to send back.
        Assert.IsType<NoContentResult>(result);
        _userServiceMock.Verify(service => service.DeleteUser(1), Times.Once);
    }

    [Fact]
    public void DeleteUser_UserDoesNotExist_ReturnsNotFound()
    {
        // Arrange
        _userServiceMock.Setup(service => service.DeleteUser(99)).Returns(false);

        // Act
        var result = _controller.DeleteUser(99);

        // Assert
        Assert.IsType<NotFoundResult>(result);
    }
}
