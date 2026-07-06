import { useState } from "react";
import { api } from "../api";
import { useProgress } from "../context/ProgressContext";

const ROLES = [
  { key: "python", label: "Python Developer" },
  { key: "java", label: "Java Developer" },
  { key: "general", label: "General / Behavioral" },
];

export default function AIInterview() {
  const [session, setSession] = useState(null); // { sessionId, aiPowered }
  const [messages, setMessages] = useState([]); // {role, text}
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [answerText, setAnswerText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [summary, setSummary] = useState(null);
  const { refresh } = useProgress();

  async function startInterview(roleKey) {
    const data = await api.startInterview(roleKey);
    setSession(data);
    setCurrentQuestion(data.question);
    setSummary(null);
    setMessages([{ role: "interviewer", text: data.question.question }]);
  }

  async function submitAnswer() {
    if (!answerText.trim()) return;
    setSubmitting(true);
    const myAnswer = answerText;
    setMessages((m) => [...m, { role: "candidate", text: myAnswer }]);
    setAnswerText("");

    try {
      const res = await api.answerInterview(session.sessionId, myAnswer);
      setMessages((m) => [
        ...m,
        { role: "feedback", text: `Score: ${res.score}/100 — ${res.feedback}` },
      ]);
      if (res.isLast) {
        setSummary(res.sessionSummary);
        refresh();
      } else {
        setCurrentQuestion(res.nextQuestion);
        setMessages((m) => [...m, { role: "interviewer", text: res.nextQuestion.question }]);
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (!session) {
    return (
      <div>
        <div className="eyebrow">Mock Interview</div>
        <h1 className="page-title">AI Interview</h1>
        <p className="page-subtitle">
          Pick a track. You'll get 3 questions and feedback after each answer, scored 0-100.
        </p>
        <div className="grid-3">
          {ROLES.map((r) => (
            <div key={r.key} className="card" style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 15, marginBottom: 14 }}>{r.label}</div>
              <button className="btn btn-primary btn-block" onClick={() => startInterview(r.key)}>
                Start
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="eyebrow">
        {session.aiPowered ? "AI-powered scoring" : "Rule-based scoring (no ANTHROPIC_API_KEY set)"}
      </div>
      <h1 className="page-title">Mock Interview in progress</h1>
      <p className="page-subtitle">Answer as you would in a real interview — specifics and examples score higher.</p>

      <div className="card" style={{ marginBottom: 20 }}>
        {messages.map((m, i) => (
          <div key={i} className={`chat-msg ${m.role}`}>
            <div className="chat-label">
              {m.role === "interviewer" ? "Interviewer" : m.role === "candidate" ? "You" : "Feedback"}
            </div>
            {m.text}
          </div>
        ))}
      </div>

      {!summary && (
        <div className="card">
          <div className="field">
            <label>Your answer</label>
            <textarea
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              placeholder="Type your answer here…"
            />
          </div>
          <button className="btn btn-primary" disabled={submitting} onClick={submitAnswer}>
            {submitting ? "Scoring…" : "Submit answer"}
          </button>
        </div>
      )}

      {summary && (
        <div className="card">
          <div className="eyebrow">Interview complete</div>
          <div className="grid-2" style={{ marginBottom: 16 }}>
            <div className="stat-card">
              <div className="stat-label">Average score</div>
              <div className="stat-value accent">{summary.averageScore}/100</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Points earned</div>
              <div className="stat-value">{summary.pointsEarned}</div>
            </div>
          </div>
          <button className="btn btn-secondary" onClick={() => setSession(null)}>
            Start another interview
          </button>
        </div>
      )}
    </div>
  );
}
