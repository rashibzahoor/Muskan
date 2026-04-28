import { useState, useRef } from "react";
import { moods } from "../data/library";

export default function Mood() {
  const [selected, setSelected] = useState(moods[0]);
  const audioRef = useRef(null);

  // 🎧 MUSIC FIX
  const playMusic = (src) => {
    if (!src) return;

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.4;
    audio.play().catch(() => {});

    audioRef.current = audio;
  };

  // 🌙 SWITCH MOOD
  const changeMood = (m) => {
    setSelected(m);
    playMusic(m.music);
  };

  return (
    <div style={{ padding: "15px", textAlign: "center" }}>

      <h2>Mood Section</h2>

      {/* 🎭 ALL 4 MOODS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          fontSize: "32px",
          marginBottom: "15px"
        }}
      >
        {moods.map((m, i) => (
          <span
            key={i}
            onClick={() => changeMood(m)}
            style={{ cursor: "pointer" }}
          >
            {m.icon}
          </span>
        ))}
      </div>

      {/* 📸 IMAGE CARD */}
      <div
        style={{
          maxWidth: "420px",
          margin: "0 auto",
          background: "#111",
          borderRadius: "14px",
          padding: "12px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
        }}
      >

        <img
          src={selected.image}
          alt={selected.title}
          style={{
            width: "100%",
            height: "260px",
            objectFit: "cover",
            borderRadius: "12px"
          }}
        />

        <h3 style={{ marginTop: "10px" }}>{selected.title}</h3>
        <p style={{ opacity: 0.85 }}>{selected.summary}</p>

      </div>

    </div>
  );
}