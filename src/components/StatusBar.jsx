import { useProgress } from "../context/ProgressContext";

export default function StatusBar() {
  const { progress } = useProgress();

  return (
    <div className="status-bar">
      <div className="status-item">● connected</div>
      <span className="status-sep">|</span>
      <div className="status-item">score: {progress ? progress.totalScore : "—"}</div>
      <span className="status-sep">|</span>
      <div className="status-item">
        streak: {progress ? progress.dailyStreak : "—"} <span className="flame">🔥</span>
      </div>
      <span className="status-sep">|</span>
      <div className="status-item" style={{ marginLeft: "auto" }}>
        interview prep portal v1.0
      </div>
    </div>
  );
}
