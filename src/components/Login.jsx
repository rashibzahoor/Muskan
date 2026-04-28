import { useState } from "react";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (username === "muskan" && password === "rashib") {
      onLogin();
    } else {
      alert("Wrong username or password 💔");
    }
  };

  return (
    <div
  style={{
    height: "100vh",
    width: "100vw",
    backgroundImage: "url(/images/miss.jpg)", // ✅ FIXED
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative"
  }}
>

      {/* 🌫️ DARK OVERLAY */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.6)"
        }}
      />

      {/* 💎 GLASS CARD */}
      <div
        style={{
          position: "relative",
          backdropFilter: "blur(15px)",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.2)",
          borderRadius: "16px",
          padding: "30px",
          width: "320px",
          color: "white",
          textAlign: "center",
          boxShadow: "0 10px 40px rgba(0,0,0,0.6)"
        }}
      >

        {/* 💖 TITLE */}
        <h2 style={{ marginBottom: "5px" }}>Muskan</h2>
        <p style={{ fontSize: "12px", opacity: 0.7, marginBottom: "20px" }}>
          Enter your world 💫
        </p>

        {/* 👤 USERNAME */}
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "12px",
            borderRadius: "10px",
            border: "none",
            outline: "none",
            background: "rgba(255,255,255,0.1)",
            color: "white"
          }}
        />

        {/* 🔒 PASSWORD */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "18px",
            borderRadius: "10px",
            border: "none",
            outline: "none",
            background: "rgba(255,255,255,0.1)",
            color: "white"
          }}
        />

        {/* 🚀 BUTTON */}
        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            background: "linear-gradient(135deg, #ff4d6d, #ff758c)",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 5px 20px rgba(255,77,109,0.5)",
            transition: "0.3s"
          }}
          onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
        >
          Login
        </button>

      </div>
    </div>
  );
}