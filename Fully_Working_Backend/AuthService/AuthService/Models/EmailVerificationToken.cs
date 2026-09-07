using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AuthService.Models
{
    [Table("email_verification_tokens")]
    public class EmailVerificationToken
    {
        [Key]
        public Guid Id { get; set; }

        [Required]
        [Column("user_id")]
        public int UserId { get; set; }

        [Required]
        [MaxLength(256)]
        [Column("token")]
        public string Token { get; set; } = string.Empty;

        [Required]
        [Column("created_at")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [Required]
        [Column("expires_at")]
        public DateTime ExpiresAt { get; set; }

        [Required]
        [Column("is_used")]
        public bool IsUsed { get; set; } = false;

        [ForeignKey("UserId")]
        public User? User { get; set; }
    }
}
