using System.ComponentModel.DataAnnotations;

namespace AuthService.DTOs
{
    public class VerifyEmailDto
    {
        [Required]
        public string Token { get; set; } = string.Empty;
    }
}
