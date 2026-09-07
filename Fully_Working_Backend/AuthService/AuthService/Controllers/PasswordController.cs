using AuthService.DTOs;
using AuthService.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace AuthService.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class PasswordController : ControllerBase
    {
        private readonly IPasswordService _passwordService;

        public PasswordController(IPasswordService passwordService)
        {
            _passwordService = passwordService;
        }

        [HttpPost("forgot-password")]
        public async Task<IActionResult> ForgotPassword(ForgotPasswordRequest request)
        {
            await _passwordService.ForgotPasswordAsync(request);

            return Ok(new
            {
                message = "Password reset link sent successfully."
            });
        }

        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetPassword(ResetPasswordRequest request)
        {
            await _passwordService.ResetPasswordAsync(request);

            return Ok(new
            {
                message = "Password reset successfully."
            });
        }

        [HttpPut("change-password")]
        public async Task<IActionResult> ChangePassword(ChangePasswordRequest request)
        {

            int userId = 1;

            await _passwordService.ChangePasswordAsync(userId, request);

            return Ok(new
            {
                message = "Password changed successfully."
            });
        }
    }
}