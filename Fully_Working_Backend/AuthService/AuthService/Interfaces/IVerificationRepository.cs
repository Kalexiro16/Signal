using System.Collections.Generic;
using System.Threading.Tasks;
using AuthService.Models;

namespace AuthService.Repositories
{
    public interface IVerificationRepository
    {
        Task<EmailVerificationToken?> GetByTokenAsync(string token);
        Task<List<EmailVerificationToken>> GetActiveTokensByUserIdAsync(int userId);
        Task AddTokenAsync(EmailVerificationToken token);
        Task UpdateTokenAsync(EmailVerificationToken token);
        Task DeleteTokensAsync(IEnumerable<EmailVerificationToken> tokens);
        Task SaveChangesAsync();
    }
}
