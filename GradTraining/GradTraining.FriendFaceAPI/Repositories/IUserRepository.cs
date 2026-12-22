using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Repositories;

public interface IUserRepository
{
    IEnumerable<User> GetUsers();
    User AddUser(User user);
    bool DeleteUser(int id);
    bool UserExists(int id);
}