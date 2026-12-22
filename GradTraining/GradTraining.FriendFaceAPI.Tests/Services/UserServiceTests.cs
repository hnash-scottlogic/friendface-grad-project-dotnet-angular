using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Repositories;
using GradTraining.FriendFaceAPI.Services;
using Moq;

namespace GradTraining.FriendFaceAPI.Tests.Services;

// These tests only cover business logic in UserService. The repository is mocked,
// so no database code runs here.
public class UserServiceTests
{
    private readonly Mock<IUserRepository> _userRepositoryMock = new();
    private readonly UserService _service;

    public UserServiceTests()
    {
        _service = new UserService(_userRepositoryMock.Object);
    }

    // The user's posts are deleted by the database's ON DELETE CASCADE, which
    // these mocked tests can't see, so this only checks the user delete itself.
    [Fact]
    public void DeleteUser_UserExists_DeletesTheUserAndReturnsTrue()
    {
        // Arrange
        _userRepositoryMock.Setup(repository => repository.DeleteUser(1)).Returns(true);

        // Act
        var result = _service.DeleteUser(1);

        // Assert
        Assert.True(result);
        _userRepositoryMock.Verify(repository => repository.DeleteUser(1), Times.Once);
    }

    [Fact]
    public void DeleteUser_UserDoesNotExist_ReturnsFalse()
    {
        // Arrange
        _userRepositoryMock.Setup(repository => repository.DeleteUser(99)).Returns(false);

        // Act
        var result = _service.DeleteUser(99);

        // Assert
        Assert.False(result);
    }

    [Fact]
    public void GetUsers_RepositoryReturnsUsers_ReturnsThoseUsers()
    {
        // Arrange
        List<User> users =
        [
            new User { Username = "alice" },
            new User { Username = "bob" },
        ];
        _userRepositoryMock.Setup(repository => repository.GetUsers()).Returns(users);

        // Act
        var result = _service.GetUsers();

        // Assert
        Assert.Same(users, result);
    }

    [Fact]
    public void AddUser_ValidUsername_PassesUserWithThatUsernameToRepository()
    {
        // Arrange
        // Return whatever user the service passes in, like the real repository does.
        _userRepositoryMock
            .Setup(repository => repository.AddUser(It.IsAny<User>()))
            .Returns((User user) => user);

        // Act
        var result = _service.AddUser("alice");

        // Assert
        // The service should build a User from the username and save it once...
        _userRepositoryMock.Verify(
            repository => repository.AddUser(It.Is<User>(user => user.Username == "alice")),
            Times.Once);

        // ...and return that user.
        Assert.Equal("alice", result.Username);
    }

    [Fact]
    public void AddUser_ValidUsername_ReturnsUserFromRepository()
    {
        // Arrange
        // The repository's result is what was actually saved, so the service
        // should return that object rather than the one it built.
        var savedUser = new User { Username = "alice" };
        _userRepositoryMock
            .Setup(repository => repository.AddUser(It.IsAny<User>()))
            .Returns(savedUser);

        // Act
        var result = _service.AddUser("alice");

        // Assert
        Assert.Same(savedUser, result);
    }

    // [Required] on the endpoint only rejects strings that are entirely whitespace,
    // so usernames with surrounding spaces get through. This test records that the
    // service currently saves them exactly as sent, without trimming.
    [Theory]
    [InlineData("  alice")]
    [InlineData("alice  ")]
    [InlineData("  alice  ")]
    public void AddUser_UsernameWithLeadingOrTrailingSpaces_SavesUsernameUnchanged(string username)
    {
        // Arrange
        _userRepositoryMock
            .Setup(repository => repository.AddUser(It.IsAny<User>()))
            .Returns((User user) => user);

        // Act
        _service.AddUser(username);

        // Assert
        _userRepositoryMock.Verify(
            repository => repository.AddUser(It.Is<User>(user => user.Username == username)),
            Times.Once);
    }
}
