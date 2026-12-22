using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Repositories;

public interface IPostRepository
{
    IEnumerable<Post> GetPosts();
    Post AddPost(Post post);
    void DeletePostsByAuthor(int authorId);
}
