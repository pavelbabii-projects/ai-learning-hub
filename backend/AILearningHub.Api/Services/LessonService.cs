using AILearningHub.Api.Models;
using AILearningHub.Api.Services.Interfaces;

namespace AILearningHub.Api.Services
{
    public class LessonService : ILessonService
    {
        public Lesson? GetById(int id)
        {
            if (id != 1)
            {
                return null;
            }

            return new Lesson
            {
                Id = 1,
                Title = "Понимание своих сильных сторон",
                Description = "Исследуйте свои профессиональные интересы, способности и сильные стороны.",
                TaskDescription =
                    "Опишите три профессиональные деятельности, которые приносят вам наибольшее удовлетворение. " +
                    "Объясните, почему именно они вам интересны и какие навыки помогают вам их выполнять."
            };
        }
    }
}
