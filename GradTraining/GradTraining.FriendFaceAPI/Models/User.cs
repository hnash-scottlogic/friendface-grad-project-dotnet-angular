using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GradTraining.FriendFaceAPI.Models;

[Table("users")]
public class User
{
    [Key]
    public string Username { get; set; } = string.Empty;
}