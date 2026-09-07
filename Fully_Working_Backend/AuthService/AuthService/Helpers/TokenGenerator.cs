using System;
using System.Security.Cryptography;

namespace AuthService.Helpers
{
    public static class TokenGenerator
    {
        public static string GenerateSecureToken()
        {
            byte[] randomBytes = RandomNumberGenerator.GetBytes(64);
            return Convert.ToBase64String(randomBytes)
                .Replace("+", "-")
                .Replace("/", "_")
                .TrimEnd('=');
        }
    }
}
