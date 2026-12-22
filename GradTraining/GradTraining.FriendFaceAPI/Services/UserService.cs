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

    // The database deletes the user's posts too: the posts.author_id foreign key
    // is ON DELETE CASCADE, so it is one statement that succeeds or fails as a whole.
    // Returns false if there is no user with this id.
    public bool DeleteUser(int id)
    {
        return _userRepository.DeleteUser(id);
    }
}
