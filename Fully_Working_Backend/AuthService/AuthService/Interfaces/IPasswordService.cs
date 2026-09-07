using AuthService.DTOs;

namespace AuthService.Interfaces
{
    public interface IPasswordService
    {
        Task ForgotPasswordAsync(ForgotPasswordRequest request);

        Task ResetPasswordAsync(ResetPasswordRequest request);

        Task ChangePasswordAsync(int userId, ChangePasswordRequest request);
    }
}