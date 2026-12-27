import { afterEach, describe, expect, it, vi } from 'vitest'
import { gradeQuiz } from '@/common/utils/quizScore'

afterEach(() => vi.unstubAllGlobals())

const reply = (status, body) => vi.fn().mockResolvedValue({ ok: status < 400, status, json: async () => body })

describe('gradeQuiz', () => {
  it('asks the backend to score, sending skipped questions as null', async () => {
    const result = { correct: 1, total: 3, percentage: 33, level: 'B1 Intermediate' }
    const fetch = reply(200, { success: true, data: result })
    vi.stubGlobal('fetch', fetch)
    expect(await gradeQuiz([{ id: 7 }, { id: 8 }, { id: 9 }], { 0: 0, 2: 3 })).toEqual(result)
    const [url, init] = fetch.mock.calls[0]
    expect(url).toMatch(/\/api\/quiz\/grade$/)
    expect(JSON.parse(init.body)).toEqual({ answers: [{ id: 7, answer: 0 }, { id: 8, answer: null }, { id: 9, answer: 3 }] })
  })

  it('returns null when the backend fails, so the page can offer a retry', async () => {
    vi.stubGlobal('fetch', reply(500, { success: false }))
    expect(await gradeQuiz([{ id: 7 }], { 0: 0 })).toBeNull()
  })

  it('still scores locally while the backend sends the answers', async () => {
    vi.stubGlobal('fetch', vi.fn())
    const questions = Array.from({ length: 30 }, (_, id) => ({ id, correctAnswer: 0 }))
    const right = (n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [i, 0]))
    for (const [n, level] of [[0, 'A1'], [3, 'A1'], [4, 'A2'], [9, 'A2'], [10, 'B1'], [15, 'B1'], [16, 'B2'], [23, 'B2'], [24, 'C1'], [27, 'C1'], [28, 'C2'], [30, 'C2']]) {
      expect((await gradeQuiz(questions, right(n))).level).toMatch(level)
    }
    expect(fetch).not.toHaveBeenCalled()
  })
})
