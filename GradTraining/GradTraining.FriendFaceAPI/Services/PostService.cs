using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Repositories;

namespace GradTraining.FriendFaceAPI.Services;

public class PostService(IPostRepository postRepository, IUserRepository userRepository) : IPostService
{
    private readonly IPostRepository _postRepository = postRepository;
    private readonly IUserRepository _userRepository = userRepository;

    public IEnumerable<Post> GetPosts()
    {
        return _postRepository.GetPosts();
    }

    // Checking the author first lets the API answer 400 Bad Request. Without the
    // check, MySQL rejects the insert on the posts.author_id foreign key and the
    // API answers 500 Internal Server Error.
    // Returns null if there is no user with the post's AuthorId.
    public Post? AddPost(Post post)
    {
        if (!_userRepository.UserExists(post.AuthorId))
        {
            return null;
        }

        return _postRepository.AddPost(post);
    }
}
