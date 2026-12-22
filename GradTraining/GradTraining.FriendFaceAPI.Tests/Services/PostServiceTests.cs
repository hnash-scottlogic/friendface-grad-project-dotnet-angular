using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Repositories;
using GradTraining.FriendFaceAPI.Services;
using Moq;

namespace GradTraining.FriendFaceAPI.Tests.Services;

// These tests only cover business logic in PostService. The repositories are mocked,
// so no database code runs here.
public class PostServiceTests
{
    private readonly Mock<IPostRepository> _postRepositoryMock = new();
    private readonly Mock<IUserRepository> _userRepositoryMock = new();
    private readonly PostService _service;

    public PostServiceTests()
    {
        _service = new PostService(_postRepositoryMock.Object, _userRepositoryMock.Object);
    }

    [Fact]
    public void GetPosts_RepositoryReturnsPosts_ReturnsThosePosts()
    {
        // Arrange
        List<Post> posts =
        [
            new Post { Id = 1, AuthorId = 1, Content = "Yo" },
            new Post { Id = 2, AuthorId = 2, Content = "Sheesh" },
        ];
        _postRepositoryMock.Setup(repository => repository.GetPosts()).Returns(posts);

        // Act
        var result = _service.GetPosts();

        // Assert
        Assert.Same(posts, result);
    }

    [Fact]
    public void AddPost_ValidPost_SavesItAndReturnsTheSavedPost()
    {
        // Arrange
        var newPost = new Post { AuthorId = 1, Content = "Hello friend" };
        var savedPost = new Post { Id = 5, AuthorId = 1, Content = "Hello friend" };
        _userRepositoryMock.Setup(repository => repository.UserExists(1)).Returns(true);
        _postRepositoryMock.Setup(repository => repository.AddPost(newPost)).Returns(savedPost);

        // Act
        var result = _service.AddPost(newPost);

        // Assert
        _postRepositoryMock.Verify(repository => repository.AddPost(newPost), Times.Once);
        Assert.Same(savedPost, result);
    }

    [Fact]
    public void AddPost_AuthorDoesNotExist_ReturnsNullWithoutSaving()
    {
        // Arrange
        var newPost = new Post { AuthorId = 99, Content = "Hello friend" };
        _userRepositoryMock.Setup(repository => repository.UserExists(99)).Returns(false);

        // Act
        var result = _service.AddPost(newPost);

        // Assert
        Assert.Null(result);
        _postRepositoryMock.Verify(repository => repository.AddPost(It.IsAny<Post>()), Times.Never);
    }
}
