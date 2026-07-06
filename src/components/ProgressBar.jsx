export default function ProgressBar({ percent }) {
  return (
    <div className="progress-track">
      <div className="progress-fill" style={{ width: `${Math.min(100, percent || 0)}%` }} />
    </div>
  );
}
