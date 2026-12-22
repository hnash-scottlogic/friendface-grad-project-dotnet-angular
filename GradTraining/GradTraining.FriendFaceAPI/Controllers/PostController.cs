using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Services;
using Microsoft.AspNetCore.Mvc;
namespace GradTraining.FriendFaceAPI.Controllers;

[ApiController]
[Route("posts")]
public class PostController(IPostService postService) : ControllerBase
{
    private readonly IPostService _postService = postService;

    [HttpGet]
    public ActionResult<IEnumerable<Post>> GetPosts()
    {
        return Ok(_postService.GetPosts());
    }

    [HttpPost]
    public ActionResult<Post> AddPost([FromBody] Post post)
    {
        var createdPost = _postService.AddPost(post);
        if (createdPost == null)
        {
            return BadRequest($"No user exists with id {post.AuthorId}.");
        }

        return Ok(createdPost);
    }
}