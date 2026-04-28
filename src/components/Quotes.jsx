export default function Quotes() {
  const quotes = [
    "Love is not something you find. It finds you.",
    "Some people stay in your heart forever.",
    "Distance means nothing when love is real.",
    "Silence also means I miss you.",
    "Real love never asks for attention.",
    "You never forget true feelings.",
    "The heart remembers what the mind forgets.",
    "Love is both happiness and pain.",
    "Memories never leave completely.",
    "Some love stories never end."
  ];

  return (
    <div style={{ padding: "15px", color: "white" }}>
      <h2>💬 Love Quotes</h2>

      {quotes.map((q, i) => (
        <p key={i} style={{ marginBottom: "10px", opacity: 0.9 }}>
          💖 {q}
        </p>
      ))}
    </div>
  );
}