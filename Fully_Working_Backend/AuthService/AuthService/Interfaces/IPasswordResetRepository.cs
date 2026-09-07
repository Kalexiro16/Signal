using AuthService.Models;

namespace AuthService.Interfaces
{
    public interface IPasswordResetRepository
    {
        void Add(PasswordResetToken token);

        PasswordResetToken? GetByToken(string token);

        void Update(PasswordResetToken token);
    }
}