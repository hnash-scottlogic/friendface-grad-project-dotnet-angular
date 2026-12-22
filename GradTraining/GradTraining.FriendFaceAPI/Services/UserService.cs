using GradTraining.FriendFaceAPI.Data;
using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Repositories;

namespace GradTraining.FriendFaceAPI.Services;

public class UserService(
    IUserRepository userRepository,
    IPostRepository postRepository,
    ITransactionRunner transactionRunner) : IUserService
{
    private readonly IUserRepository _userRepository = userRepository;
    private readonly IPostRepository _postRepository = postRepository;
    private readonly ITransactionRunner _transactionRunner = transactionRunner;

    public IEnumerable<User> GetUsers()
    {
        return _userRepository.GetUsers();
    }

    public User AddUser(string username)
    {
        var user = new User { Username = username };
        return _userRepository.AddUser(user);
    }

    // Deleting a user also deletes all of their posts.
    // The posts must go first: the posts.author_id foreign key stops MySQL
    // deleting a user that posts still point to.
    // Both deletes run in one transaction, so if deleting the user fails the
    // posts are restored rather than lost.
    // Returns false if there is no user with this id.
    public bool DeleteUser(int id)
    {
        return _transactionRunner.RunInTransaction(() =>
        {
            _postRepository.DeletePostsByAuthor(id);
            return _userRepository.DeleteUser(id);
        });
    }
}
