namespace Chat
{
    public interface IChatBotService
    {
        Task<string> GetReplyAsync(string message);

    }
}
