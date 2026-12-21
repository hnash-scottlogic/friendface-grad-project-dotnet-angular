using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Repositories;

namespace GradTraining.FriendFaceAPI.Services;

public class UserService(IUserRepository userRepository) : IUserService
{
    private readonly IUserRepository _userRepository = userRepository;

    public IEnumerable<User> GetUsers()
    {
        return _userRepository.GetUsers();
    }

    public User AddUser(string username)
    {
        var user = new User { Username = username };
        return _userRepository.AddUser(user);
    }
}