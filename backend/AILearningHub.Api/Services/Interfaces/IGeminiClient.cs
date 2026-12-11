namespace AILearningHub.Api.Services.Interfaces
{
    public interface IGeminiClient
    {
        Task<string> GenerateAsync(string prompt, CancellationToken cancellationToken = default);
    }
}