using AuthService.DTOs;
using AuthService.Models;
using AuthService.Repositories;
using AuthService.Services;
using AuthService.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using System.Linq;
using System.Threading.Tasks;
using System;

namespace AuthService.Controllers
{
    [ApiController]
    [Route("auth")]
    public class AuthController : ControllerBase
    {
        private readonly IUserRepository _userRepository;
        private readonly IJwtService _jwtService;
        private readonly IRefreshTokenRepository _refreshTokenRepository;
        private readonly IVerificationService _verificationService;
        private readonly ILogger<AuthController> _logger;

        public AuthController(
            IUserRepository userRepository,
            IJwtService jwtService,
            IRefreshTokenRepository refreshTokenRepository,
            IVerificationService verificationService,
            ILogger<AuthController> logger)
        {
            _userRepository = userRepository;
            _jwtService = jwtService;
            _refreshTokenRepository = refreshTokenRepository;
            _verificationService = verificationService;
            _logger = logger;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterRequest request)
        {
            var existingUser = await _userRepository.GetByEmailAsync(request.Email);

            if (existingUser != null)
            {
                return BadRequest("Email already exists.");
            }

            var user = new User
            {
                Username = request.Username,
                Email = request.Email,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
                Role = request.Role,
                IsEmailVerified = false,
                IsActive = true
            };

            await _userRepository.AddAsync(user);
            await _userRepository.SaveChangesAsync();

            try
            {
                var emailResult = await _verificationService.SendVerificationEmailAsync(user.Email);
                if (!emailResult.Success)
                {
                    _logger.LogWarning("User registered but verification email failed: {Message}", emailResult.Message);
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to send verification email for registered user {Email}", user.Email);
            }

            return Ok("User registered successfully. Please check your email to verify your account.");
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginRequest request)
        {
            
            var user = await _userRepository.GetByEmailAsync(request.Email);

            if (user == null)
            {
                return BadRequest("Invalid email or password.");
            }

            bool isPasswordValid = BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash);

            if (!isPasswordValid)
            {
                return BadRequest("Invalid email or password.");
            }

            if (!user.IsActive)
            {
                return BadRequest("Your account is deactivated.");
            }

            var accessToken = _jwtService.GenerateAccessToken(user);

            var refreshToken = _jwtService.GenerateRefreshToken();

            var refreshTokenEntity = new RefreshToken
            {
                UserId = user.Id,
                Token = refreshToken,
                ExpiresAt = _jwtService.GetRefreshTokenExpiry(),
                CreatedAt = DateTime.UtcNow,
                IsRevoked = false
            };

            await _refreshTokenRepository.AddAsync(refreshTokenEntity);
            await _refreshTokenRepository.SaveChangesAsync();

            return Ok(new
            {
                AccessToken = accessToken,
                RefreshToken = refreshToken,
                User = new 
                {
                    Id = user.Id,
                    Username = user.Username,
                    Email = user.Email
                }
            });
        }

        [HttpGet("/users")]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _userRepository.GetAllAsync();

            var response = users.Select(user => new UserResponse
            {
                Id = user.Id,
                Username = user.Username,
                Email = user.Email,
                Role = (int)user.Role
            });

            return Ok(response);
        }

        [HttpGet("/users/{id}")]
        public async Task<IActionResult> GetUserById(int id)
        {
            var user = await _userRepository.GetByIdAsync(id);

            if (user == null)
            {
                return NotFound("User not found.");
            }

            var response = new UserResponse
            {
                Id = user.Id,
                Username = user.Username,
                Email = user.Email,
                Role = (int)user.Role
            };

            return Ok(response);
        }

        [HttpPut("/users/{id}/role")]
        public async Task<IActionResult> UpdateRole(int id, UpdateRoleRequest request)
        {
            var user = await _userRepository.GetByIdAsync(id);

            if (user == null)
            {
                return NotFound("User not found.");
            }

            user.Role = request.Role;

            await _userRepository.UpdateAsync(user);
            await _userRepository.SaveChangesAsync();

            return Ok("Role updated successfully.");
        }

        [HttpDelete("/users/{id}")]
        public async Task<IActionResult> DeleteUser(int id)
        {
            var user = await _userRepository.GetByIdAsync(id);

            if (user == null)
            {
                return NotFound("User not found.");
            }

            await _userRepository.DeleteAsync(user);
            await _userRepository.SaveChangesAsync();

            return Ok("User deleted successfully.");
        }

        [HttpPost("send-verification-email")]
        public async Task<IActionResult> SendVerificationEmail([FromBody] SendVerificationDto request)
        {
            var response = await _verificationService.SendVerificationEmailAsync(request.Email);
            if (!response.Success)
            {
                if (response.Message == "User not found.")
                {
                    return NotFound(response);
                }
                return BadRequest(response);
            }
            return Ok(response);
        }

        [HttpGet("verify-email")]
        public async Task<IActionResult> VerifyEmail([FromQuery] string token)
        {
            var response = await _verificationService.VerifyEmailAsync(token);
            if (!response.Success)
            {
                if (response.Message == "User not found.")
                {
                    return NotFound(response);
                }
                return BadRequest(response);
            }
            return Ok(response);
        }

        [HttpPost("resend-verification")]
        public async Task<IActionResult> ResendVerification([FromBody] SendVerificationDto request)
        {
            var response = await _verificationService.ResendVerificationEmailAsync(request.Email);
            if (!response.Success)
            {
                if (response.Message == "User not found.")
                {
                    return NotFound(response);
                }
                return BadRequest(response);
            }
            return Ok(response);
        }
    }
}
