namespace AILearningHub.Api.Models.AI
{
    public class AiFeedback
    {
        public string Summary { get; set; } = string.Empty;

        public string CompletionStatus { get; set; } = string.Empty;

        public List<FeedbackItem> Strengths { get; set; } = [];

        public List<FeedbackItem> ImprovementAreas { get; set; } = [];

        public List<string> Recommendations { get; set; } = [];

        public string NextStep { get; set; } = string.Empty;
    }

    public class FeedbackItem
    {
        public string Title { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;
    }
}