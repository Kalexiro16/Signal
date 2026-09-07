using AuthService.Models;

namespace AuthService.Services
{
    public interface IJwtService
    {
        string GenerateAccessToken(User user);

        string GenerateRefreshToken();

        DateTime GetAccessTokenExpiry();

        DateTime GetRefreshTokenExpiry();
    }
}
