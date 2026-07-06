import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useProgress } from "../context/ProgressContext";
import ProgressBar from "../components/ProgressBar";

const CATEGORY_META = {
  python: { label: "Python", to: "/python" },
  java: { label: "Java", to: "/java" },
  aptitude: { label: "Aptitude", to: "/aptitude" },
};

export default function Dashboard() {
  const { user } = useAuth();
  const { progress } = useProgress();

  return (
    <div>
      <div className="eyebrow">Dashboard</div>
      <h1 className="page-title">Welcome back, {user?.username}</h1>
      <p className="page-subtitle">Here's where your prep stands right now.</p>

      <div className="grid-3">
        <div className="card stat-card">
          <div className="stat-label">Total score</div>
          <div className="stat-value accent">{progress ? progress.totalScore : "—"}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Daily streak</div>
          <div className="stat-value">{progress ? `${progress.dailyStreak} 🔥` : "—"}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Questions solved</div>
          <div className="stat-value">
            {progress
              ? Object.values(progress.categories).reduce((sum, c) => sum + c.correct, 0)
              : "—"}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 28 }}>
        <div className="eyebrow">Category progress</div>
        {Object.entries(CATEGORY_META).map(([key, meta]) => {
          const cat = progress?.categories?.[key];
          return (
            <Link to={meta.to} key={key} style={{ display: "block" }}>
              <div className="card" style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <strong>{meta.label}</strong>
                  <span style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)", fontSize: 13 }}>
                    {cat ? `${cat.correct}/${cat.total} correct` : "0/—"}
                  </span>
                </div>
                <ProgressBar percent={cat?.completion || 0} />
              </div>
            </Link>
          );
        })}
      </div>

      <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Link to="/daily" className="btn btn-primary">
          Take today's daily challenge →
        </Link>
        <Link to="/interview" className="btn btn-secondary">
          Start an AI mock interview
        </Link>
      </div>
    </div>
  );
}
