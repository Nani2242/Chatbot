using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Chat.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ChatController : ControllerBase
    {

        private readonly IChatBotService _bot;
        public ChatController(IChatBotService bot) => _bot = bot;

        [HttpPost]
        public async Task<ActionResult<ChatResponse>> Post([FromBody] ChatRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Message))
                return BadRequest("Message is required.");

            return new ChatResponse(await _bot.GetReplyAsync(request.Message));
        }
        [HttpGet("ping")]
        public IActionResult Ping() => Ok("Chat API is running");
    }
}
