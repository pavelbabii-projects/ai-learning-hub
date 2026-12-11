using System.Text.Json;
using AILearningHub.Api.Models;
using AILearningHub.Api.Models.AI;
using AILearningHub.Api.Services.Interfaces;

namespace AILearningHub.Api.Services.AI
{
    public class AiFeedbackService : IFeedbackGenerator
    {
        private readonly IGeminiClient _geminiClient;

        public AiFeedbackService(IGeminiClient geminiClient)
        {
            _geminiClient = geminiClient;
        }


        public async Task<AiFeedback> GenerateAsync(Lesson lesson, string answer, CancellationToken cancellationToken = default)
        {
            var prompt = $$"""
                Ты — AI-помощник образовательной платформы SOFIA AI.
                Твоя задача — анализировать ответы пользователей на практические задания
                и предоставлять конструктивную, персонализированную обратную связь.

                ИНФОРМАЦИЯ ОБ УРОКЕ:
                {{lesson.Title}}

                ОПИСАНИЕ ЗАДАНИЯ:
                {{lesson.TaskDescription}}

                ОТВЕТ ПОЛЬЗОВАТЕЛЯ:
                {{answer}}

                КРИТЕРИИ АНАЛИЗА:
                1. Полнота выполнения задания.
                2. Конкретность и содержательность ответа.
                3. Осознанность и глубина размышлений.
                4. Сильные стороны, которые действительно проявляются в ответе.
                5. Области, которые можно улучшить.

                ПРАВИЛА АНАЛИЗА:
                - Отвечай исключительно на русском языке.
                - Все текстовые значения JSON должны быть на русском языке.
                - Названия полей JSON оставляй на английском языке.
                - Анализируй только предоставленный ответ.
                - Не ставь психологических диагнозов.
                - Не делай категоричных выводов о личности и профессиональной пригодности.
                - Не выдумывай факты, навыки и качества пользователя.
                - Отличай факты из ответа от собственных предположений.
                - Будь доброжелательным, конкретным и конструктивным.
                - Не ограничивайся общими рекомендациями.
                - Предлагай действия, которые пользователь может выполнить самостоятельно.
                - Если задание выполнено частично, объясни, чего именно не хватает.
                - Не считай близкие по смыслу примеры разными деятельностями без достаточных оснований.
                - Не используй числовые оценки и рейтинги.

                СТАТУС ВЫПОЛНЕНИЯ:
                - completed — задание выполнено.
                - partially_completed — задание выполнено частично.
                - needs_revision — ответ требует существенной доработки.

                ФОРМАТ ОТВЕТА:
                Верни только корректный JSON без Markdown-разметки и дополнительных комментариев.

                СТРУКТУРА JSON:
                {
                    "summary": "Краткое резюме анализа ответа",
                    "completionStatus": "completed | partially_completed | needs_revision",
                    "strengths": [
                        {
                            "title": "Название сильной стороны",
                            "description": "Описание с обоснованием на основании ответа пользователя"
                        }
                    ],
                    "improvementAreas": [
                        {
                            "title": "Область для улучшения",
                            "description": "Что именно можно улучшить и почему"
                        }
                    ],
                    "recommendations": [
                        "Конкретная рекомендация пользователю"
                    ],
                    "nextStep": "Одно конкретное следующее действие пользователя"
                }
                """;

            var json = await _geminiClient.GenerateAsync(prompt, cancellationToken);
            var feedback = JsonSerializer.Deserialize<AiFeedback>(
                json,
                new JsonSerializerOptions
                {
                    PropertyNameCaseInsensitive = true
                });

            return feedback ?? throw new InvalidOperationException("Не удалось обработать ответ Gemini.");
        }

    }
}