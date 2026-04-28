import { useState } from "react";
import Home from "./components/Home";
import Stories from "./components/Stories";
import Quotes from "./components/Quotes";
import Mood from "./components/Mood";
import Login from "./components/Login";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("home");

  // 🔐 If not logged in → show Login page
  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  // 🚪 Logout with confirmation
  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout? 💔"
    );

    if (confirmLogout) {
      setLoggedIn(false);
    }
  };

  return (
    <div
      style={{
        background: "#000",
        color: "white",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column"
      }}
    >

      {/* 🔝 NAVBAR */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px",
          borderBottom: "1px solid #222"
        }}
      >

        {/* LEFT SIDE NAV */}
        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={() => setPage("home")}>🏠</button>
          <button onClick={() => setPage("stories")}>💖</button>
          <button onClick={() => setPage("quotes")}>💬</button>
          <button onClick={() => setPage("mood")}>🌙</button>
        </div>

        {/* RIGHT SIDE LOGOUT */}
        <button
          onClick={handleLogout}
          style={{
            padding: "6px 12px",
            borderRadius: "8px",
            border: "none",
            background: "#ff4d6d",
            color: "white",
            cursor: "pointer"
          }}
        >
          Logout 🚪
        </button>

      </div>

      {/* 📄 PAGE CONTENT */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {page === "home" && <Home />}
        {page === "stories" && <Stories />}
        {page === "quotes" && <Quotes />}
        {page === "mood" && <Mood />}
      </div>

    </div>
  );
}