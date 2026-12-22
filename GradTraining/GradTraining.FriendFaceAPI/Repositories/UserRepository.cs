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

    // Returns false if there is no user with this id, so callers can respond with 404.
    public bool DeleteUser(int id)
    {
        var user = _friendFaceContext.Users.Find(id);
        if (user == null)
        {
            return false;
        }

        _friendFaceContext.Users.Remove(user);
        _friendFaceContext.SaveChanges();
        return true;
    }

    public bool UserExists(int id)
    {
        return _friendFaceContext.Users.Any(user => user.Id == id);
    }
}