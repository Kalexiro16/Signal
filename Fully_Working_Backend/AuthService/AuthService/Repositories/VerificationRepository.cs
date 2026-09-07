using AuthService.Data;
using AuthService.Models;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AuthService.Repositories
{
    public class VerificationRepository : IVerificationRepository
    {
        private readonly AppDbContext _context;

        public VerificationRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<EmailVerificationToken?> GetByTokenAsync(string token)
        {
            return await _context.EmailVerificationTokens
                .Include(t => t.User)
                .FirstOrDefaultAsync(t => t.Token == token);
        }

        public async Task<List<EmailVerificationToken>> GetActiveTokensByUserIdAsync(int userId)
        {
            return await _context.EmailVerificationTokens
                .Where(t => t.UserId == userId && !t.IsUsed && t.ExpiresAt > DateTime.UtcNow)
                .ToListAsync();
        }

        public async Task AddTokenAsync(EmailVerificationToken token)
        {
            await _context.EmailVerificationTokens.AddAsync(token);
        }

        public Task UpdateTokenAsync(EmailVerificationToken token)
        {
            _context.EmailVerificationTokens.Update(token);
            return Task.CompletedTask;
        }

        public Task DeleteTokensAsync(IEnumerable<EmailVerificationToken> tokens)
        {
            _context.EmailVerificationTokens.RemoveRange(tokens);
            return Task.CompletedTask;
        }

        public async Task SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}
