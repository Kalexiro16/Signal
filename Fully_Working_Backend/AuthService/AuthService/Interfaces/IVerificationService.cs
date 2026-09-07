using System.Threading.Tasks;
using AuthService.DTOs;

namespace AuthService.Interfaces
{
    public interface IVerificationService
    {
        Task<ApiResponse> SendVerificationEmailAsync(string email);
        Task<ApiResponse> VerifyEmailAsync(string token);
        Task<ApiResponse> ResendVerificationEmailAsync(string email);
    }
}
