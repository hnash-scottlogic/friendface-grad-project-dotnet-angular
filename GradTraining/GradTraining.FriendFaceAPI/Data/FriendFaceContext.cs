using Microsoft.EntityFrameworkCore;
using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Data;

public class FriendFaceContext : DbContext
{
    public FriendFaceContext(DbContextOptions<FriendFaceContext> options) : base(options) { }

    public DbSet<User> Users { get; set; } = null!;
    public DbSet<Post> Posts { get; set; } = null!;
}