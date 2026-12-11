using AILearningHub.Api.DTOs;
using AILearningHub.Api.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace AILearningHub.Api.Controllers
{
    [ApiController]
    [Route("api/feedback")]
    public class FeedbackController : ControllerBase
    {
        private readonly IFeedbackGenerator _feedbackGenerator;
        private readonly ILessonService _lessonService;

        public FeedbackController(IFeedbackGenerator feedbackGenerator, ILessonService lessonService)
        {
            _feedbackGenerator = feedbackGenerator;
            _lessonService = lessonService;
        }

        [HttpPost]
        public async Task<ActionResult<FeedbackResponse>> Submit(SubmitAnswerRequest request, CancellationToken cancellationToken)
        {
            var lesson = _lessonService.GetById(request.LessonId);

            if (lesson is null)
            {
                return NotFound(new
                {
                    message = "Урок не найден."
                });
            }

            var feedback = await _feedbackGenerator.GenerateAsync(
                lesson,
                request.Answer,
                cancellationToken);

            return Ok(new FeedbackResponse
            {
                LessonId = lesson.Id,
                Feedback = feedback
            });
        }
    }
}