using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Services;

public interface IPostService
{
    IEnumerable<Post> GetPosts();
    // Returns null if the post's author doesn't exist.
    Post? AddPost(Post post);
}
