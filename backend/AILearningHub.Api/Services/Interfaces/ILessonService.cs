using AILearningHub.Api.Models;

namespace AILearningHub.Api.Services.Interfaces
{
    public interface ILessonService
    {
        Lesson? GetById(int id);
    }
}
