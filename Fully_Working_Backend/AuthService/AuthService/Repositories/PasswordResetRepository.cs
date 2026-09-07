using AuthService.Data;
using AuthService.Interfaces;
using AuthService.Models;
using System.Linq;

namespace AuthService.Repositories
{
    public class PasswordResetRepository : IPasswordResetRepository
    {
        private readonly AppDbContext _context;

        public PasswordResetRepository(AppDbContext context)
        {
            _context = context;
        }

        public void Add(PasswordResetToken token)
        {
            _context.PasswordResetTokens.Add(token);
            _context.SaveChanges();
        }

        public PasswordResetToken? GetByToken(string token)
        {
            return _context.PasswordResetTokens
                .FirstOrDefault(x => x.Token == token);
        }

        public void Update(PasswordResetToken token)
        {
            _context.PasswordResetTokens.Update(token);
            _context.SaveChanges();
        }
    }
}