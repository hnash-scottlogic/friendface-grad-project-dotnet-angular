using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Data;

namespace GradTraining.FriendFaceAPI.Repositories;

public class UserRepository(FriendFaceContext friendFaceContext) : IUserRepository
{
    private readonly FriendFaceContext _friendFaceContext = friendFaceContext;

    public IEnumerable<User> GetUsers()
    {
        return _friendFaceContext.Users.ToList();
    }

    public User AddUser(User user)
    {
        _friendFaceContext.Users.Add(user);
        _friendFaceContext.SaveChanges();
        return user;
    }
}