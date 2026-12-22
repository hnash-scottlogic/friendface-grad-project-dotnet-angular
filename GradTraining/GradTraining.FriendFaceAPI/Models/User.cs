using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GradTraining.FriendFaceAPI.Models;

[Table("users")]
public class User
{
    // Matches the auto-increment primary key in the friendface.users table:
    // MySQL generates the value when a user is inserted.
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("username")]
    [MaxLength(50)]
    public string Username { get; set; } = string.Empty;
}
