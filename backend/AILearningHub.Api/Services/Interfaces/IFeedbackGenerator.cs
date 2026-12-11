using AILearningHub.Api.Models;
using AILearningHub.Api.Models.AI;

namespace AILearningHub.Api.Services.Interfaces
{
    public interface IFeedbackGenerator
    {
        Task<AiFeedback> GenerateAsync(
            Lesson lesson,
            string answer,
            CancellationToken cancellationToken = default);
    }
}