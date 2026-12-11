using System.ComponentModel.DataAnnotations;

namespace AILearningHub.Api.DTOs
{
    public class SubmitAnswerRequest
    {
        [Range(1, int.MaxValue)]
        public int LessonId { get; set; }

        [Required]
        [MinLength(20)]
        [MaxLength(10000)]
        public string Answer { get; set; } = string.Empty;
    }
}