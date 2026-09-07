using AuthService.DTOs;
using AuthService.Helpers;
using AuthService.Interfaces;
using AuthService.Models;
using AuthService.Repositories;
using System;
using System.Threading.Tasks;

namespace AuthService.Services
{
    public class PasswordService : IPasswordService
    {
        private readonly IUserRepository _userRepository;
        private readonly IPasswordResetRepository _passwordResetRepository;
        private readonly IEmailService _emailService;

        public PasswordService(
            IUserRepository userRepository,
            IPasswordResetRepository passwordResetRepository,
            IEmailService emailService)
        {
            _userRepository = userRepository;
            _passwordResetRepository = passwordResetRepository;
            _emailService = emailService;
        }

        public async Task ForgotPasswordAsync(ForgotPasswordRequest request)
        {
            var user = await _userRepository.GetByEmailAsync(request.Email);

            if (user == null)
                throw new Exception("User not found.");

            var token = Guid.NewGuid().ToString();

            var resetToken = new PasswordResetToken
            {
                Token = token,
                UserId = user.Id,
                CreatedAt = DateTime.UtcNow,
                ExpiryDate = DateTime.UtcNow.AddMinutes(30),
                IsUsed = false
            };

            _passwordResetRepository.Add(resetToken);

            var resetLink =
                $"http://localhost:5104/reset-password?token={token}";

            await _emailService.SendEmailAsync(
                user.Email,
                "Password Reset",
                $"Click here to reset your password:\n{resetLink}");
        }

        public async Task ResetPasswordAsync(ResetPasswordRequest request)
        {
            var resetToken =
                _passwordResetRepository.GetByToken(request.Token);

            if (resetToken == null)
                throw new Exception("Invalid token.");

            if (resetToken.IsUsed)
                throw new Exception("Token already used.");

            if (resetToken.ExpiryDate < DateTime.UtcNow)
                throw new Exception("Token expired.");

            if (!PasswordValidator.IsValid(request.NewPassword))
                throw new Exception("Password does not satisfy policy.");

            var user =
                await _userRepository.GetByIdAsync(resetToken.UserId);

            if (user == null)
                throw new Exception("User not found.");

            user.PasswordHash =
                BCrypt.Net.BCrypt.HashPassword(request.NewPassword);

            await _userRepository.UpdateAsync(user);

            resetToken.IsUsed = true;

            _passwordResetRepository.Update(resetToken);
        }

        public async Task ChangePasswordAsync(
            int userId,
            ChangePasswordRequest request)
        {
            var user = await _userRepository.GetByIdAsync(userId);

            if (user == null)
                throw new Exception("User not found.");

            bool isCorrect =
                BCrypt.Net.BCrypt.Verify(
                    request.OldPassword,
                    user.PasswordHash);

            if (!isCorrect)
                throw new Exception("Old password is incorrect.");

            if (!PasswordValidator.IsValid(request.NewPassword))
                throw new Exception("Password does not satisfy policy.");

            user.PasswordHash =
                BCrypt.Net.BCrypt.HashPassword(request.NewPassword);

            await _userRepository.UpdateAsync(user);
        }
    }
}