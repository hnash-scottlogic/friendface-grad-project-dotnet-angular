using GradTraining.FriendFaceAPI.Data;
using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Repositories;
using GradTraining.FriendFaceAPI.Services;
using Moq;

namespace GradTraining.FriendFaceAPI.Tests.Services;

// These tests only cover business logic in UserService. The repositories are mocked,
// so no database code runs here.
public class UserServiceTests
{
    private readonly Mock<IUserRepository> _userRepositoryMock = new();
    private readonly Mock<IPostRepository> _postRepositoryMock = new();
    private readonly Mock<ITransactionRunner> _transactionRunnerMock = new();
    private readonly UserService _service;

    // Every call the mocks receive, in order, so tests can check the sequence.
    private readonly List<string> _calls = [];

    public UserServiceTests()
    {
        // Run the work straight away, as the real runner does, and record where
        // the transaction starts and ends.
        _transactionRunnerMock
            .Setup(runner => runner.RunInTransaction(It.IsAny<Func<bool>>()))
            .Returns((Func<bool> work) =>
            {
                _calls.Add("begin transaction");
                var result = work();
                _calls.Add("end transaction");
                return result;
            });

        _service = new UserService(
            _userRepositoryMock.Object,
            _postRepositoryMock.Object,
            _transactionRunnerMock.Object);
    }

    [Fact]
    public void DeleteUser_UserExists_DeletesTheirPostsBeforeTheUserAndReturnsTrue()
    {
        // Arrange
        // Record the order the repositories are called in, because the posts must be
        // deleted first or the database's foreign key blocks deleting the user.
        _postRepositoryMock
            .Setup(repository => repository.DeletePostsByAuthor(1))
            .Callback(() => _calls.Add("delete posts"));
        _userRepositoryMock
            .Setup(repository => repository.DeleteUser(1))
            .Callback(() => _calls.Add("delete user"))
            .Returns(true);

        // Act
        var result = _service.DeleteUser(1);

        // Assert
        Assert.True(result);
        // Both deletes must happen inside the one transaction, so they succeed
        // or fail together.
        Assert.Equal(
            ["begin transaction", "delete posts", "delete user", "end transaction"],
            _calls);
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
