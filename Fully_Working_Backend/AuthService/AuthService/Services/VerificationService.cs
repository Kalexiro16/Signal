using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using AuthService.Configurations;
using AuthService.DTOs;
using AuthService.Helpers;
using AuthService.Interfaces;
using AuthService.Models;
using AuthService.Repositories;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace AuthService.Services
{
    public class VerificationService : IVerificationService
    {
        private readonly IUserRepository _userRepository;
        private readonly IVerificationRepository _verificationRepository;
        private readonly IEmailService _emailService;
        private readonly EmailSettings _emailSettings;
        private readonly ILogger<VerificationService> _logger;

        public VerificationService(
            IUserRepository userRepository,
            IVerificationRepository verificationRepository,
            IEmailService emailService,
            IOptions<EmailSettings> emailSettings,
            ILogger<VerificationService> logger)
        {
            _userRepository = userRepository;
            _verificationRepository = verificationRepository;
            _emailService = emailService;
            _emailSettings = emailSettings.Value;
            _logger = logger;
        }

        public async Task<ApiResponse> SendVerificationEmailAsync(string email)
        {
            var user = await _userRepository.GetByEmailAsync(email);
            if (user == null)
            {
                _logger.LogWarning("Verification email request failed: User not found for email.");
                return ApiResponse.Fail("User not found.");
            }

            if (user.IsEmailVerified)
            {
                _logger.LogWarning("Verification email request failed: User is already verified.");
                return ApiResponse.Fail("Email is already verified.");
            }

            string token = TokenGenerator.GenerateSecureToken();

            var tokenEntity = new EmailVerificationToken
            {
                Id = Guid.NewGuid(),
                UserId = user.Id,
                Token = token,
                CreatedAt = DateTime.UtcNow,
                ExpiresAt = DateTime.UtcNow.AddHours(24),
                IsUsed = false
            };

            await _verificationRepository.AddTokenAsync(tokenEntity);
            await _verificationRepository.SaveChangesAsync();

            try
            {
                string verificationUrl = $"{_emailSettings.AppBaseUrl}/auth/verify-email?token={token}";
                string body = $"Hello {user.Username},\n\nThank you for registering.\n\nClick below to verify your account.\n\n{verificationUrl}\n\nThis link expires in 24 hours.\n\nRegards\nReal Time Chat Team";

                await _emailService.SendEmailAsync(user.Email, "Verify your email address", body);
                return ApiResponse.Ok("Verification email sent successfully.");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "SMTP Failure: Failed to send verification email for user {UserId}", user.Id);
                return ApiResponse.Fail("Email sending failed.");
            }
        }

        public async Task<ApiResponse> VerifyEmailAsync(string token)
        {
            if (string.IsNullOrWhiteSpace(token))
            {
                _logger.LogWarning("Invalid Token: Empty token provided.");
                return ApiResponse.Fail("Verification token is invalid.");
            }

            var tokenEntity = await _verificationRepository.GetByTokenAsync(token);
            if (tokenEntity == null)
            {
                _logger.LogWarning("Invalid Token: Token not found in database.");
                return ApiResponse.Fail("Verification token is invalid.");
            }

            if (tokenEntity.IsUsed)
            {
                _logger.LogWarning("Invalid Token: Token has already been used.");
                return ApiResponse.Fail("Verification token is invalid.");
            }

            if (tokenEntity.ExpiresAt < DateTime.UtcNow)
            {
                _logger.LogWarning("Expired Token: Token has expired.");
                return ApiResponse.Fail("Verification token is invalid.");
            }

            var user = await _userRepository.GetByIdAsync(tokenEntity.UserId);
            if (user == null)
            {
                _logger.LogWarning("User Not Found: UserId {UserId} associated with token not found.", tokenEntity.UserId);
                return ApiResponse.Fail("User not found.");
            }

            if (user.IsEmailVerified)
            {
                _logger.LogWarning("Already Verified: User {UserId} is already verified.", user.Id);
                return ApiResponse.Fail("Email is already verified.");
            }

            user.IsEmailVerified = true;
            tokenEntity.IsUsed = true;

            await _userRepository.UpdateAsync(user);
            await _verificationRepository.UpdateTokenAsync(tokenEntity);
            
            await _userRepository.SaveChangesAsync();
            await _verificationRepository.SaveChangesAsync();

            _logger.LogInformation("Verification Successful for user {UserId}", user.Id);
            return ApiResponse.Ok("Email verified successfully.");
        }

        public async Task<ApiResponse> ResendVerificationEmailAsync(string email)
        {
            var user = await _userRepository.GetByEmailAsync(email);
            if (user == null)
            {
                _logger.LogWarning("Resend verification failed: User not found for email.");
                return ApiResponse.Fail("User not found.");
            }

            if (user.IsEmailVerified)
            {
                _logger.LogWarning("Resend verification failed: User is already verified.");
                return ApiResponse.Fail("Email is already verified.");
            }

            var oldTokens = await _verificationRepository.GetActiveTokensByUserIdAsync(user.Id);
            if (oldTokens.Count > 0)
            {
                await _verificationRepository.DeleteTokensAsync(oldTokens);
                _logger.LogInformation("Deleted {Count} old active token(s) for user {UserId}", oldTokens.Count, user.Id);
            }

            string token = TokenGenerator.GenerateSecureToken();

            var tokenEntity = new EmailVerificationToken
            {
                Id = Guid.NewGuid(),
                UserId = user.Id,
                Token = token,
                CreatedAt = DateTime.UtcNow,
                ExpiresAt = DateTime.UtcNow.AddHours(24),
                IsUsed = false
            };

            await _verificationRepository.AddTokenAsync(tokenEntity);
            await _verificationRepository.SaveChangesAsync();

            try
            {
                string verificationUrl = $"{_emailSettings.AppBaseUrl}/auth/verify-email?token={token}";
                string body = $"Hello {user.Username},\n\nThank you for registering.\n\nClick below to verify your account.\n\n{verificationUrl}\n\nThis link expires in 24 hours.\n\nRegards\nReal Time Chat Team";

                await _emailService.SendEmailAsync(user.Email, "Verify your email address", body);
                return ApiResponse.Ok("Verification email resent successfully.");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "SMTP Failure: Failed to resend verification email for user {UserId}", user.Id);
                return ApiResponse.Fail("Email sending failed.");
            }
        }
    }
}
