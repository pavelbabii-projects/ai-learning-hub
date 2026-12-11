namespace AILearningHub.Api.Options
{
    public class AiOptions
    {
        public string Provider { get; set; } = "Gemini";

        public string Model { get; set; } = "gemini-2.5-flash";

        public string BaseUrl { get; set; } =
            "https://generativelanguage.googleapis.com/v1beta";

        public string ApiKey { get; set; } = string.Empty;
    }
}