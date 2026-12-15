using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Services
{
    public class EmployeeOfTheMonthService(bool formatNamesInUpperCase, ILogger<EmployeeOfTheMonthService> logger)
    {
        private readonly bool _formatNamesInUpperCase = formatNamesInUpperCase;
        private readonly ILogger<EmployeeOfTheMonthService> _logger = logger;

        public Employee ComputeEmployeeOfTheMonth()
        {
            var username = Environment.UserName;
            var formattedName = _formatNamesInUpperCase ? username.ToUpper() : username;

            _logger.LogInformation("Selected employee of the month: {Name}", formattedName);

            return new Employee(formattedName);
        }
    }
}