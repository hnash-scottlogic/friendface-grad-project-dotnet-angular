using GradTraining.FriendFaceAPI.Controllers;
using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Services;
using Microsoft.AspNetCore.Mvc;
using Moq;

namespace GradTraining.FriendFaceAPI.Tests.Controllers;

// These tests only cover API concerns. The service is mocked, so no business logic
// or database code runs here; that is covered by PostServiceTests.
public class PostControllerTests
{
    private readonly Mock<IPostService> _postServiceMock = new();
    private readonly PostController _controller;

    public PostControllerTests()
    {
        _controller = new PostController(_postServiceMock.Object);
    }

    [Fact]
    public void GetPosts_ServiceReturnsNoPosts_ReturnsOkWithEmptyList()
    {
        // Arrange
        _postServiceMock.Setup(service => service.GetPosts()).Returns([]);

        // Act
        var result = _controller.GetPosts();

        // Assert
        var okResult = Assert.IsType<OkObjectResult>(result.Result);
        var returnedPosts = Assert.IsType<IEnumerable<Post>>(okResult.Value, exactMatch: false);
        Assert.Empty(returnedPosts);
    }

    [Fact]
    public void GetPosts_ServiceReturnsPosts_ReturnsOkWithThosePosts()
    {
        // Arrange
        List<Post> posts =
        [
            new Post { Id = 1, AuthorId = 1, Content = "Yo", Title = "This is a yo" },
            new Post { Id = 2, AuthorId = 2, Content = "Sheesh" },
        ];
        _postServiceMock.Setup(service => service.GetPosts()).Returns(posts);

        // Act
        var result = _controller.GetPosts();

        // Assert
        var okResult = Assert.IsType<OkObjectResult>(result.Result);
        Assert.Same(posts, okResult.Value);
    }

    [Fact]
    public void AddPost_ValidPost_CallsServiceAndReturnsOkWithCreatedPost()
    {
        // Arrange
        var newPost = new Post { AuthorId = 1, Content = "Hello friend" };
        var createdPost = new Post { Id = 5, AuthorId = 1, Content = "Hello friend" };
        _postServiceMock.Setup(service => service.AddPost(newPost)).Returns(createdPost);

        // Act
        var result = _controller.AddPost(newPost);

        // Assert
        var okResult = Assert.IsType<OkObjectResult>(result.Result);
        Assert.Same(createdPost, okResult.Value);
        _postServiceMock.Verify(service => service.AddPost(newPost), Times.Once);
        _postServiceMock.VerifyNoOtherCalls();
    }

    [Fact]
    public void AddPost_ServiceReturnsNull_ReturnsBadRequest()
    {
        // Arrange
        var newPost = new Post { AuthorId = 99, Content = "Hello friend" };
        _postServiceMock.Setup(service => service.AddPost(newPost)).Returns((Post?)null);

        // Act
        var result = _controller.AddPost(newPost);

        // Assert
        var badRequestResult = Assert.IsType<BadRequestObjectResult>(result.Result);
        Assert.Equal("No user exists with id 99.", badRequestResult.Value);
    }
}
