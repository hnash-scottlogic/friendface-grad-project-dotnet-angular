using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Services;

public interface IUserService
{
    IEnumerable<User> GetUsers();
    User AddUser(string username);
    bool DeleteUser(int id);
}