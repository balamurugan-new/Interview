import { useEffect, useState } from "react";
import { api } from "../api";
import { useProgress } from "../context/ProgressContext";

const LETTERS = ["A", "B", "C", "D"];

export default function QuizCategory({ category, title, promptLabel }) {
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const { refresh } = useProgress();

  useEffect(() => {
    setLoading(true);
    api
      .getQuestions(category)
      .then((data) => {
        // Shuffle client-side so repeat visits feel fresh
        const shuffled = [...data.questions].sort(() => Math.random() - 0.5);
        setQuestions(shuffled);
      })
      .finally(() => setLoading(false));
  }, [category]);

  const current = questions[index];

  async function handleSelect(optionIndex) {
    if (result) return; // already answered
    setSelected(optionIndex);
    const res = await api.submitAnswer(category, current.id, optionIndex);
    setResult(res);
    if (res.correct) setSessionCorrect((c) => c + 1);
    refresh();
  }

  function handleNext() {
    setSelected(null);
    setResult(null);
    setIndex((i) => (i + 1 < questions.length ? i + 1 : 0));
  }

  if (loading) return <div className="center-page">Loading {title.toLowerCase()} questions…</div>;
  if (!current) return <div className="center-page">No questions available.</div>;

  return (
    <div>
      <div className="eyebrow">{promptLabel}</div>
      <h1 className="page-title">{title} Questions</h1>
      <p className="page-subtitle">
        Question {index + 1} of {questions.length} · Session correct: {sessionCorrect}
      </p>

      <div className="terminal-card">
        <div className="terminal-header">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
          <span style={{ marginLeft: 8 }}>
            {category}_interview.py — question_{current.id}
          </span>
          <span
            className={`badge badge-${current.difficulty}`}
            style={{ marginLeft: "auto" }}
          >
            {current.difficulty}
          </span>
        </div>
        <div className="terminal-body">
          <p className="question-text">
            <span className="terminal-prompt">$</span>
            {current.question}
            {!result && <span className="cursor-blink" />}
          </p>

          {current.options.map((opt, i) => {
            let cls = "option-row";
            if (selected === i) cls += " selected";
            if (result) {
              if (i === result.correctAnswerIndex) cls += " correct";
              else if (i === selected) cls += " incorrect";
            }
            return (
              <div key={i} className={cls} onClick={() => handleSelect(i)}>
                <span className="option-label">// {LETTERS[i]}</span>
                <span>{opt}</span>
              </div>
            );
          })}

          {result && (
            <div className={`chat-msg feedback`} style={{ marginTop: 14 }}>
              <div className="chat-label">{result.correct ? "correct ✓" : "incorrect ✗"} — +{result.pointsEarned} pts</div>
              {result.explanation}
            </div>
          )}
        </div>
      </div>

      {result && (
        <button className="btn btn-primary" onClick={handleNext}>
          Next question →
        </button>
      )}
    </div>
  );
}
