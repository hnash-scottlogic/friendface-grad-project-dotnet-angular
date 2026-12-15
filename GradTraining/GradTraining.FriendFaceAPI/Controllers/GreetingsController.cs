using GradTraining.FriendFaceAPI.Models;
using Microsoft.AspNetCore.Mvc;
using GradTraining.FriendFaceAPI.Services;

namespace GradTraining.FriendFaceAPI.Controllers;

[ApiController]
[Route("[controller]")]
public class GreetingsController : ControllerBase
{
    private readonly EmployeeOfTheMonthService _employeeService;

    public GreetingsController(EmployeeOfTheMonthService employeeService)
    {
        _employeeService = employeeService;
    }


    [HttpGet]
    public ActionResult<string> GetGreeting()
    {
        return "Sup";
    }

    [HttpGet("{locale}")]
    public ActionResult<string> LocalisedGreeting(string locale)
    {
      if (locale == "fr")
      {
      return "Bonjour";
      }

      return "Hello";
    }

    [HttpGet("employee")]
    public ActionResult<Employee> EmployeeOfTheMonth()
    {
        // update to use service
        return _employeeService.ComputeEmployeeOfTheMonth();
    }

    [HttpPost("welcome")]
    public ActionResult<string> Welcome([FromBody] Employee employee)
    {
        return $"Welcome {employee.Name}!";
    }
}