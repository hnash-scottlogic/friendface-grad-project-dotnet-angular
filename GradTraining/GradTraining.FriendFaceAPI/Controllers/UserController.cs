using System.ComponentModel.DataAnnotations;
using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Services;
using Microsoft.AspNetCore.Mvc;
namespace GradTraining.FriendFaceAPI.Controllers;

[ApiController]
[Route("[controller]")]
public class UsersController(IUserService userService) : ControllerBase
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
}