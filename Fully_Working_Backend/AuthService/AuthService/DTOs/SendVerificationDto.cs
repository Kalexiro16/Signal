using System.ComponentModel.DataAnnotations;

namespace AuthService.DTOs
{
    public class SendVerificationDto
    {
        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;
    }
}
