using System;
using System.Net;
using System.Net.Mail;
using System.Threading.Tasks;
using AuthService.Configurations;
using AuthService.Interfaces;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace AuthService.Services
{
    public class EmailService : IEmailService
    {
        private readonly EmailSettings _emailSettings;
        private readonly ILogger<EmailService> _logger;

        public EmailService(
            IOptions<EmailSettings> emailSettings,
            ILogger<EmailService> logger)
        {
            _emailSettings = emailSettings.Value;
            _logger = logger;
        }

        public async Task SendEmailAsync(
            string toEmail,
            string subject,
            string body)
        {
            try
            {
                _logger.LogInformation(
                    "Sending email to {Email}",
                    toEmail);

                using var smtpClient = new SmtpClient(
                    _emailSettings.Host,
                    _emailSettings.Port)
                {
                    Credentials = new NetworkCredential(
                        _emailSettings.SenderEmail,
                        _emailSettings.Password
                    ),

                    EnableSsl = true,

                    DeliveryMethod =
                        SmtpDeliveryMethod.Network
                };

                using var mailMessage = new MailMessage
                {
                    From = new MailAddress(
                        _emailSettings.SenderEmail,
                        _emailSettings.SenderName
                    ),

                    Subject = subject,

                    Body = body,

                    IsBodyHtml = false
                };

                mailMessage.To.Add(toEmail);

                await smtpClient.SendMailAsync(mailMessage);

                _logger.LogInformation(
                    "Email sent successfully to {Email}",
                    toEmail);
            }
            catch (Exception ex)
            {
                _logger.LogError(
                    ex,
                    "Failed to send email to {Email}",
                    toEmail);

                throw;
            }
        }
    }
}