export default function Stories() {
  const stories = [
    {
      title: "Some People Stay in the Heart",
      text: `There are people who don’t stay in your life forever, but they stay in your heart forever. 
You stop talking to them, you stop seeing them, but somehow they still become a part of your daily thoughts. 
Every song reminds you of them. Every silent moment feels like their presence. 

Love doesn’t always mean togetherness. Sometimes love means learning how to live with memories. 
And even after everything ends, your heart still chooses them quietly.`,
    },

    {
      title: "Distance Was Never the Problem",
      text: `People say distance breaks love. But that’s never true. 
Distance only shows what is real and what is not.

If someone is truly yours, even silence feels like connection. 
Even miles feel like seconds. But when it’s not real, even standing next to them feels far away.

It was never distance… it was always emotion.`,
    },

    {
      title: "The Love That Was Never Said",
      text: `Some love stories never get names. They exist only in silence.

You wanted to say everything, but you stayed quiet. 
Not because you didn’t feel enough, but because you felt too much.

And that’s the hardest love… the one that never leaves your heart but never becomes reality.`,
    },

    {
      title: "Waiting Without Expectation",
      text: `Waiting becomes painful only when you expect something back. 
But sometimes you wait not for someone to return… but for your heart to forget them.

You don’t hope anymore, but still a small part of you listens for something that will never come.

And that becomes a part of who you are.`,
    }
  ];

  return (
    <div style={{ padding: "15px", color: "white" }}>
      <h2>💖 Love Stories</h2>

      {stories.map((s, i) => (
        <div
          key={i}
          style={{
            marginBottom: "15px",
            background: "#111",
            padding: "12px",
            borderRadius: "12px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.5)"
          }}
        >
          <h3 style={{ color: "#ff4d6d" }}>{s.title}</h3>

          <p style={{ lineHeight: "1.6", opacity: 0.9 }}>
            {s.text}
          </p>
        </div>
      ))}
    </div>
  );
}