
import { useEffect, useState } from 'react';

import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Divider,
  Paper,
  Stack,
  TextField,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import TipsAndUpdatesOutlinedIcon from '@mui/icons-material/TipsAndUpdatesOutlined';
import HistoryOutlinedIcon from '@mui/icons-material/History';

import { getLesson } from './api/lessons';
import { submitAnswer } from './api/feedback';
import { getHistory, saveHistoryItem } from './api/historyStorage';

import type { Lesson } from './types/lesson';
import type {
  AiFeedback,
  CompletionStatus,
} from './types/feedback';
import type { LearningHistoryItem } from './types/history';

const MIN_ANSWER_LENGTH = 20;

const statusConfig: Record<
  CompletionStatus,
  { label: string; color: 'success' | 'warning' | 'error' }
> = {
  completed: {
    label: 'Выполнено',
    color: 'success',
  },
  partially_completed: {
    label: 'Выполнено частично',
    color: 'warning',
  },
  needs_revision: {
    label: 'Требует доработки',
    color: 'error',
  },
};

function App() {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<AiFeedback | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [history, setHistory] = useState<LearningHistoryItem[]>(() =>
    getHistory(),
  );

  const [selectedHistoryItem, setSelectedHistoryItem] =
    useState<LearningHistoryItem | null>(null);

  const loadLesson = async (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);

    try {
      const data = await getLesson(1);

      if (!signal?.aborted) {
        setLesson(data);
      }
    } catch (err) {
      if (!signal?.aborted) {
        console.error('Failed to load lesson:', err);
        setError('Не удалось загрузить урок. Проверьте подключение к серверу.');
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    const controller = new AbortController();

    void loadLesson(controller.signal);

    return () => controller.abort();
  }, []);

  const handleSubmit = async () => {
    if (!lesson || answer.trim().length < MIN_ANSWER_LENGTH) {
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    setFeedback(null);

    try {
      const response = await submitAnswer({
        lessonId: lesson.id,
        answer: answer.trim(),
      });

      setFeedback(response.feedback);

      const historyItem: LearningHistoryItem = {
        id: Date.now().toString(),
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        answer: answer.trim(),
        feedback: response.feedback,
        createdAt: new Date().toISOString(),
      };

      const updatedHistory = saveHistoryItem(historyItem);

      setHistory(updatedHistory);
      setAnswer('');
    } catch (err) {
      console.error('Failed to submit answer:', err);
      setSubmitError(
        'Не удалось получить AI-анализ. Попробуйте отправить ответ ещё раз.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const renderFeedbackItems = (
    title: string,
    items: { title: string; description: string }[],
    icon: React.ReactNode,
  ) => (
    <Box>
      <Stack
        direction="row"
        spacing={1}
        sx={{
          mb: 2,
          alignItems: 'center',
        }}
      >
        {icon}
        <Typography variant="h6">{title}</Typography>
      </Stack>

      <Stack spacing={2}>
        {items.map((item, index) => (
          <Box key={`${item.title}-${index}`}>
            <Typography sx={{ fontWeight: 600 }} gutterBottom>
              {item.title}
            </Typography>

            <Typography color="text.secondary">
              {item.description}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );

  const renderFeedbackDetails = (feedbackData: AiFeedback) => (
    <>
      <Typography variant="h6" gutterBottom>
        Результат анализа
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {feedbackData.summary}
      </Typography>

      <Divider sx={{ my: 3 }} />

      {renderFeedbackItems(
        'Сильные стороны',
        feedbackData.strengths,
        <CheckCircleOutlineIcon color="success" />,
      )}

      <Divider sx={{ my: 3 }} />

      {renderFeedbackItems(
        'Области для улучшения',
        feedbackData.improvementAreas,
        <TipsAndUpdatesOutlinedIcon color="warning" />,
      )}

      <Divider sx={{ my: 3 }} />

      <Typography variant="h6" gutterBottom>
        Рекомендации
      </Typography>

      <Stack spacing={1.5}>
        {feedbackData.recommendations.map((recommendation, index) => (
          <Stack
            key={index}
            direction="row"
            spacing={1.5}
            sx={{ alignItems: 'flex-start' }}
          >
            <Chip
              label={index + 1}
              size="small"
              color="primary"
              variant="outlined"
            />

            <Typography color="text.secondary">
              {recommendation}
            </Typography>
          </Stack>
        ))}
      </Stack>

      <Box
        sx={{
          mt: 4,
          p: 3,
          borderRadius: 2,
          bgcolor: 'secondary.main',
        }}
      >
        <Typography variant="h6" gutterBottom>
          Следующий шаг
        </Typography>

        <Typography>
          {feedbackData.nextStep}
        </Typography>
      </Box>
    </>
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Box
        component="header"
        sx={{
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      >
        <Container maxWidth="md">
          <Stack
            direction="row"
            spacing={1.5}
            sx={{ py: 2, alignItems: 'center' }}
          >
            <SchoolOutlinedIcon color="primary" sx={{ fontSize: 30 }} />

            <Typography variant="h6" color="text.primary">
              AI Learning Hub
            </Typography>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ py: 6 }}>
        <Typography variant="overline" color="primary">
          ОБУЧЕНИЕ И РАЗВИТИЕ
        </Typography>

        <Typography variant="h4" sx={{ mt: 1, mb: 2 }}>
          Ваше обучение
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Изучайте новые темы, выполняйте практические задания
          и получайте персональную обратную связь от AI-помощника.
        </Typography>

        {loading && (
          <Stack spacing={2} sx={{ py: 6, alignitems: 'center' }}>
            <CircularProgress />

            <Typography color="text.secondary">
              Загружаем урок...
            </Typography>
          </Stack>
        )}

        {error && (
          <Alert
            severity="error"
            action={
              <Button
                color="inherit"
                size="small"
                onClick={() => void loadLesson()}
              >
                Повторить
              </Button>
            }
          >
            {error}
          </Alert>
        )}

        {!loading && !error && lesson && (
          <Stack spacing={3}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4 },
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Typography variant="overline" color="primary">
                УРОК {lesson.id}
              </Typography>

              <Typography variant="h5" sx={{ mt: 1, mb: 2 }}>
                {lesson.title}
              </Typography>

              <Typography color="text.secondary" sx={{ mb: 4 }}>
                {lesson.description}
              </Typography>

              <Box
                sx={{
                  p: 3,
                  bgcolor: 'secondary.main',
                  borderRadius: 2,
                }}
              >
                <Typography variant="h6" gutterBottom>
                  Практическое задание
                </Typography>

                <Typography color="text.primary">
                  {lesson.taskDescription}
                </Typography>
              </Box>

              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" gutterBottom>
                  Ваш ответ
                </Typography>

                <TextField
                  fullWidth
                  multiline
                  minRows={6}
                  maxRows={12}
                  placeholder="Опишите свой опыт, интересы и профессиональные направления..."
                  value={answer}
                  onChange={(event) => {
                    setAnswer(event.target.value);
                    setFeedback(null);
                    setSubmitError(null);
                  }}
                  disabled={submitting}
                  helperText={`Минимум ${MIN_ANSWER_LENGTH} символов. Сейчас: ${answer.trim().length}`}
                />

                {submitError && (
                  <Alert severity="error" sx={{ mt: 2 }}>
                    {submitError}
                  </Alert>
                )}

                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  startIcon={
                    submitting ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : (
                      <AutoAwesomeOutlinedIcon />
                    )
                  }
                  disabled={
                    submitting ||
                    answer.trim().length < MIN_ANSWER_LENGTH
                  }
                  onClick={() => void handleSubmit()}
                  sx={{ mt: 3 }}
                >
                  {submitting
                    ? 'Анализируем ответ...'
                    : 'Отправить на AI-анализ'}
                </Button>
              </Box>
            </Paper>

            {submitting && (
              <Paper elevation={0} sx={{ p: 4, textAlign: 'center' }}>
                <CircularProgress />

                <Typography sx={{ mt: 2 }}>
                  AI анализирует ваш ответ. Это может занять некоторое время.
                </Typography>
              </Paper>
            )}

            {feedback && (
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, sm: 4 },
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={2}
                  sx={{
                    mb: 3,
                    justifyContent: 'space-between',
                    alignItems: { xs: 'flex-start', sm: 'center' },
                  }}
                >
                  <Stack direction="row" sx={{alignItems:"center"}} spacing={1}>
                    <AutoAwesomeOutlinedIcon color="primary" />

                    <Typography variant="h5">
                      AI-анализ
                    </Typography>
                  </Stack>

                  <Chip
                    label={statusConfig[feedback.completionStatus].label}
                    color={statusConfig[feedback.completionStatus].color}
                  />
                </Stack>

                {renderFeedbackDetails(feedback)}
              </Paper>
            )}

            {history.length > 0 && (
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, sm: 4 },
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{ mb: 3, alignItems: "center" }}
                >
                  <HistoryOutlinedIcon color="primary" />

                  <Typography variant="h5">
                    История обучения
                  </Typography>
                </Stack>

                <Stack spacing={2}>
                  {history.map((item) => (
                    <Box
                      key={item.id}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: 'background.default',
                      }}
                    >
                      <Typography sx={{ fontWeight: 600 }}>
                        {item.lessonTitle}
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                      >
                        {new Date(item.createdAt).toLocaleString('ru-RU')}
                      </Typography>

                      <Typography
                        color="text.secondary"
                        sx={{
                          mt: 1,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {item.answer}
                      </Typography>

                      <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={1.5}
                        sx={{ mt: 2, alignItems: { xs: 'flex-start', sm: 'center' } }}
                      >
                        <Chip
                          size="small"
                          label={
                            statusConfig[item.feedback.completionStatus].label
                          }
                          color={
                            statusConfig[item.feedback.completionStatus].color
                          }
                        />

                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => setSelectedHistoryItem(item)}
                        >
                          Посмотреть результат
                        </Button>
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              </Paper>
            )}

            <Dialog
              open={selectedHistoryItem !== null}
              onClose={() => setSelectedHistoryItem(null)}
              fullWidth
              maxWidth="md"
            >
              {selectedHistoryItem && (
                <>
                  <DialogTitle>
                    <Stack
                      direction={{ xs: 'column', sm: 'row' }}
                      sx={{alignItems:{ xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between' }}
                      spacing={1}
                    >
                      <Typography variant="h6">
                        Результат обучения
                      </Typography>

                      <Chip
                        label={
                          statusConfig[
                            selectedHistoryItem.feedback.completionStatus
                          ].label
                        }
                        color={
                          statusConfig[
                            selectedHistoryItem.feedback.completionStatus
                          ].color
                        }
                      />
                    </Stack>
                  </DialogTitle>

                  <DialogContent dividers>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {selectedHistoryItem.lessonTitle}
                    </Typography>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      {new Date(
                        selectedHistoryItem.createdAt,
                      ).toLocaleString('ru-RU')}
                    </Typography>

                    <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
                      Ваш ответ
                    </Typography>

                    <Paper
                      variant="outlined"
                      sx={{
                        p: 2,
                        bgcolor: 'background.default',
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      <Typography color="text.secondary">
                        {selectedHistoryItem.answer}
                      </Typography>
                    </Paper>

                    <Divider sx={{ my: 3 }} />

                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ mb: 2, alignItems: "center" }}
                    >
                      <AutoAwesomeOutlinedIcon color="primary" />

                      <Typography variant="h5">
                        AI-анализ
                      </Typography>
                    </Stack>

                    {renderFeedbackDetails(selectedHistoryItem.feedback)}
                  </DialogContent>

                  <DialogActions sx={{ p: 2 }}>
                    <Button
                      variant="contained"
                      onClick={() => setSelectedHistoryItem(null)}
                    >
                      Закрыть
                    </Button>
                  </DialogActions>
                </>
              )}
            </Dialog>
          </Stack>
        )}
      </Container>
    </Box>
  );
}

export default App;