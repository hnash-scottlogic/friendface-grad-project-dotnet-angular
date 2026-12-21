using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Repositories;

public interface IUserRepository
{
    IEnumerable<User> GetUsers();
    User AddUser(User user);
}