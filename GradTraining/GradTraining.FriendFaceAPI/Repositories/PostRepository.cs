using GradTraining.FriendFaceAPI.Data;
using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Repositories;

public class PostRepository(FriendFaceContext friendFaceContext) : IPostRepository
{
    private readonly FriendFaceContext _friendFaceContext = friendFaceContext;

    public IEnumerable<Post> GetPosts()
    {
        return _friendFaceContext.Posts.ToList();
    }

    public Post AddPost(Post post)
    {
        _friendFaceContext.Posts.Add(post);
        _friendFaceContext.SaveChanges();
        return post;
    }
}
