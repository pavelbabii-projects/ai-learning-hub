using System.Net.Http.Json;
using System.Text.Json;
using Microsoft.Extensions.Options;
using AILearningHub.Api.Options;
using AILearningHub.Api.Services.Interfaces;

namespace AILearningHub.Api.Services.AI
{
    public class GeminiClient : IGeminiClient
    {
        private readonly HttpClient _httpClient;
        private readonly AiOptions _options;

        public GeminiClient(HttpClient httpClient, IOptions<AiOptions> options)
        {
            _httpClient = httpClient;
            _options = options.Value;
        }


        public async Task<string> GenerateAsync(
            string prompt,
            CancellationToken cancellationToken = default)
        {
            var url = $"{_options.BaseUrl.TrimEnd('/')}/models/{_options.Model}:generateContent";

            const int maxAttempts = 3;

            for (var attempt = 1; attempt <= maxAttempts; attempt++)
            {
                using var request = new HttpRequestMessage(HttpMethod.Post, url);
                request.Headers.Add("x-goog-api-key", _options.ApiKey);

                request.Content = JsonContent.Create(new
                {
                    contents = new[]
                    {
                        new
                        {
                            parts = new[]
                            {
                                new { text = prompt }
                            }
                        }
                    },
                    generationConfig = new
                    {
                        responseMimeType = "application/json"
                    }
                });

                using var response = await _httpClient.SendAsync(request, cancellationToken);
                var responseContent = await response.Content.ReadAsStringAsync(cancellationToken);
                if (response.IsSuccessStatusCode)
                {
                    using var document = JsonDocument.Parse(responseContent);

                    var text = document.RootElement
                        .GetProperty("candidates")[0]
                        .GetProperty("content")
                        .GetProperty("parts")[0]
                        .GetProperty("text")
                        .GetString();

                    if (string.IsNullOrWhiteSpace(text))
                    {
                        throw new InvalidOperationException("Gemini вернул пустой ответ.");
                    }

                    return text;
                }

                var isTemporaryError =
                    response.StatusCode == System.Net.HttpStatusCode.ServiceUnavailable ||
                    response.StatusCode == System.Net.HttpStatusCode.TooManyRequests ||
                    response.StatusCode == System.Net.HttpStatusCode.BadGateway ||
                    response.StatusCode == System.Net.HttpStatusCode.GatewayTimeout;

                if (!isTemporaryError || attempt == maxAttempts)
                {
                    throw new HttpRequestException($"Ошибка Gemini API ({(int)response.StatusCode}): {responseContent}");
                }

                var delay = TimeSpan.FromSeconds(Math.Pow(2, attempt));

                await Task.Delay(delay, cancellationToken);
            }

            throw new InvalidOperationException("Не удалось получить ответ от Gemini.");
        }

    }
}