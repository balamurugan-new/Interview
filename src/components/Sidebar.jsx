import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LINKS = [
  { to: "/", label: "Dashboard", icon: "~" },
  { to: "/python", label: "Python", icon: "py" },
  { to: "/java", label: "Java", icon: "jv" },
  { to: "/aptitude", label: "Aptitude", icon: "#" },
  { to: "/daily", label: "Daily Challenge", icon: "@" },
  { to: "/interview", label: "AI Interview", icon: ">_" },
  { to: "/leaderboard", label: "Leaderboard", icon: "^" },
];

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="sidebar">
      <div className="brand">
        prep<span>//</span>portal
      </div>
      <nav>
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
          >
            <span className="nav-icon">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 8 }}>
          Signed in as <strong style={{ color: "var(--text)" }}>{user?.username}</strong>
        </div>
        <button className="logout-btn" onClick={logout}>
          Log out
        </button>
      </div>
    </aside>
  );
}
