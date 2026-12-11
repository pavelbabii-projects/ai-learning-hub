using AILearningHub.Api.Models.AI;

namespace AILearningHub.Api.DTOs
{
    public class FeedbackResponse
    {
        public int LessonId { get; set; }

        public AiFeedback Feedback { get; set; } = new();
    }
}