const KEY = "paysaathi.learningProgress.v1";
export function readProgress() {
  try { const value = JSON.parse(localStorage.getItem(KEY) || "{}"); return { completedLessons: Array.isArray(value.completedLessons) ? value.completedLessons : [], quizAttempts: Array.isArray(value.quizAttempts) ? value.quizAttempts : [] }; }
  catch { return { completedLessons: [], quizAttempts: [] }; }
}
function writeProgress(value) { localStorage.setItem(KEY, JSON.stringify(value)); }
export function markLessonComplete(id) { const p = readProgress(); if (!p.completedLessons.includes(id)) p.completedLessons.push(id); writeProgress(p); return p; }
export function saveQuizAttempt(attempt) { const p = readProgress(); p.quizAttempts.unshift({ ...attempt, completedAt: new Date().toISOString() }); p.quizAttempts = p.quizAttempts.slice(0, 30); writeProgress(p); return p; }
