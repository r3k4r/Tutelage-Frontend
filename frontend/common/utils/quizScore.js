import { api } from './api'

// Highest share of correct answers (inclusive) for each level; same limits as the backend's utils/quizScore.js.
const LEVEL_LIMITS = [
  [0.1, 'A1 Beginner'],
  [0.3, 'A2 Pre-intermediate'],
  [0.53, 'B1 Intermediate'],
  [0.77, 'B2 Upper-Intermediate'],
  [0.9, 'C1 Advanced'],
  [1, 'C2 Proficient'],
]

/**
 * Scores a finished test. `answers` maps question index → chosen option.
 * Resolves to `{ correct, total, percentage, level }`, or null if the backend couldn't be reached.
 */
export async function gradeQuiz(questions, answers) {
  // An older backend still sends the correct answers and has no /grade; so does an attempt saved
  // before the update. Remove this branch (and LEVEL_LIMITS) once the new backend is live.
  if (questions.every((q) => q.correctAnswer !== undefined)) {
    const total = questions.length
    const correct = questions.filter((q, i) => answers[i] === q.correctAnswer).length
    const [, level] = LEVEL_LIMITS.find(([share]) => correct <= Math.floor(total * share))
    return { correct, total, percentage: Math.round((correct / total) * 100), level }
  }

  const res = await api('/api/quiz/grade', {
    method: 'POST',
    body: { answers: questions.map((q, i) => ({ id: q.id, answer: answers[i] ?? null })) },
  })
  return res.ok ? res.data.data : null
}
