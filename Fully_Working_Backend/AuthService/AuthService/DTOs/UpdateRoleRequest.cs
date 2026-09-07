using AuthService.Enums;
using System.ComponentModel.DataAnnotations;

namespace AuthService.DTOs
{
    public class UpdateRoleRequest
    {
        [Required]
        public UserRole Role { get; set; }
    }
}