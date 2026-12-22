using System.Text.RegularExpressions;

namespace Chat
{
    public class SimpleChatBotService: IChatBotService
    {
        private static readonly (string[] Keywords, string Reply)[] Rules =
    {
        (new[] { "hello", "hi", "hey" }, "Hi there! How can I help you?"),
        (new[] { "price", "pricing", "cost" }, "You can find our pricing on the Pricing page."),
        (new[] { "support", "help" }, "Our support team is at support@example.com."),
        (new[] { "bye", "goodbye" }, "Goodbye! Have a great day."),
        (new[] { "hours", "open", "timing" }, "We are open Monday to Friday, 9 AM to 6 PM."),
        (new[] { "location", "address", "where" }, "We are located in Bengaluru."),
        (new[] { "refund", "return" }, "Refunds are processed within 7 working days."),
        (new[] { "thanks", "thank" }, "You're welcome!"),
    };

        public Task<string> GetReplyAsync(string message)
        {
            var words = Regex.Matches(message.ToLowerInvariant(), @"\w+")
                             .Select(m => m.Value).ToHashSet();

            foreach (var (keywords, reply) in Rules)
                if (keywords.Any(words.Contains))
                    return Task.FromResult(reply);

            return Task.FromResult("Sorry, I didn't understand that. Can you rephrase?");
        }
    }
}
