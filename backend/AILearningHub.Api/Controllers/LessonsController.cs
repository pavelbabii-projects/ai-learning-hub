using AILearningHub.Api.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace AILearningHub.Api.Controllers
{
    [ApiController]
    [Route("api/lessons")]
    public class LessonsController : ControllerBase
    {
        private readonly ILessonService _lessonService;

        public LessonsController(ILessonService lessonService)
        {
            _lessonService = lessonService;
        }

        [HttpGet("{id:int}")]
        public IActionResult GetById(int id)
        {
            var lesson = _lessonService.GetById(id);

            if (lesson is null)
            {
                return NotFound(new
                {
                    message = "Урок не найден."
                });
            }

            return Ok(lesson);
        }
    }
}
