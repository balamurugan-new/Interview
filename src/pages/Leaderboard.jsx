import { useEffect, useState } from "react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";

export default function Leaderboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    api
      .getLeaderboard()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="center-page">Loading leaderboard…</div>;

  return (
    <div>
      <div className="eyebrow">Rankings</div>
      <h1 className="page-title">Leaderboard</h1>
      <p className="page-subtitle">Top scorers across every category and the daily challenge.</p>

      {data.myRank && (
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="stat-label">Your rank</div>
          <div className="stat-value accent">
            #{data.myRank.rank} · {data.myRank.score} pts
          </div>
        </div>
      )}

      <div className="card">
        {data.leaderboard.length === 0 && (
          <p style={{ color: "var(--text-muted)" }}>No scores yet — be the first to answer a question!</p>
        )}
        {data.leaderboard.map((entry) => (
          <div key={entry.userId} className={`lb-row ${entry.userId === user?.id ? "me" : ""}`}>
            <div className={`lb-rank ${entry.rank === 1 ? "top1" : ""}`}>#{entry.rank}</div>
            <div className="lb-name">{entry.username}</div>
            <div className="lb-score">{entry.score} pts</div>
          </div>
        ))}
      </div>
    </div>
  );
}
