using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GradTraining.FriendFaceAPI.Models;

[Table("posts")]
public class Post
{
    // Auto-increment primary key: MySQL generates the value when a post is inserted.
    [Key]
    [Column("id")]
    public int Id { get; set; }

    // Foreign key to users.id. MySQL rejects a post whose author doesn't exist.
    [Column("author_id")]
    public int AuthorId { get; set; }

    [Column("content")]
    [Required]
    public string Content { get; set; } = string.Empty;

    // Nullable (?) because these columns allow NULL in the database.
    [Column("title")]
    public string? Title { get; set; }

    // Stored as text in the database, e.g. "17/11/2026", not as a date type.
    [Column("date")]
    public string? Date { get; set; }
}
