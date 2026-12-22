using System.ComponentModel.DataAnnotations;
using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Services;
using Microsoft.AspNetCore.Mvc;
namespace GradTraining.FriendFaceAPI.Controllers;

[ApiController]
[Route("users")]
public class UserController(IUserService userService) : ControllerBase
{
    private readonly IUserService _userService = userService;

    [HttpGet]
    public ActionResult<IEnumerable<User>> GetUsers()
    {
        return Ok(_userService.GetUsers());
    }

    [HttpPost]
    public ActionResult<User> AddUser([FromQuery][Required] string username)
    {
        var user = _userService.AddUser(username);
        return Ok(user);
    }

    // Also deletes all of the user's posts: the database cascades the delete.
    [HttpDelete("{id}")]
    public ActionResult DeleteUser(int id)
    {
        var deleted = _userService.DeleteUser(id);
        if (!deleted)
        {
            return NotFound();
        }

        return NoContent();
    }
}