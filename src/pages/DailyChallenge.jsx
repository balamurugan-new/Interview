import { useEffect, useState } from "react";
import { api } from "../api";
import { useProgress } from "../context/ProgressContext";

const LETTERS = ["A", "B", "C", "D"];

export default function DailyChallenge() {
  const [daily, setDaily] = useState(null);
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const { refresh } = useProgress();

  useEffect(() => {
    load();
  }, []);

  function load() {
    setLoading(true);
    api
      .getDaily()
      .then(setDaily)
      .finally(() => setLoading(false));
  }

  async function handleSelect(i) {
    if (result || daily.alreadyCompletedToday) return;
    setSelected(i);
    try {
      const res = await api.submitDaily(i);
      setResult(res);
      refresh();
    } catch (err) {
      setResult({ error: err.message });
    }
  }

  if (loading) return <div className="center-page">Loading today's challenge…</div>;

  return (
    <div>
      <div className="eyebrow">{daily.date}</div>
      <h1 className="page-title">Daily Challenge</h1>
      <p className="page-subtitle">
        Current streak: <strong style={{ color: "var(--accent)" }}>{daily.currentStreak} 🔥</strong> — answer
        correctly today to keep it alive.
      </p>

      {daily.alreadyCompletedToday && !result && (
        <div className="success-banner">You've already completed today's challenge. Come back tomorrow!</div>
      )}

      <div className="terminal-card">
        <div className="terminal-header">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
          <span style={{ marginLeft: 8 }}>daily_challenge.py — {daily.question.category}</span>
          <span className={`badge badge-${daily.question.difficulty}`} style={{ marginLeft: "auto" }}>
            {daily.question.difficulty}
          </span>
        </div>
        <div className="terminal-body">
          <p className="question-text">
            <span className="terminal-prompt">$</span>
            {daily.question.question}
            {!result && <span className="cursor-blink" />}
          </p>

          {daily.question.options.map((opt, i) => {
            let cls = "option-row";
            if (selected === i) cls += " selected";
            if (result && result.correct !== undefined) {
              if (result.correct && i === selected) cls += " correct";
              if (!result.correct && i === selected) cls += " incorrect";
            }
            return (
              <div key={i} className={cls} onClick={() => handleSelect(i)}>
                <span className="option-label">// {LETTERS[i]}</span>
                <span>{opt}</span>
              </div>
            );
          })}

          {result && result.error && <div className="error-banner">{result.error}</div>}

          {result && result.correct !== undefined && (
            <div className="chat-msg feedback" style={{ marginTop: 14 }}>
              <div className="chat-label">
                {result.correct ? `correct ✓ — +${result.pointsEarned} pts` : "incorrect ✗"} · streak now{" "}
                {result.currentStreak} 🔥
              </div>
              {result.explanation}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
