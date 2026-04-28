export default function Home() {

  const stories = [
    {
      title: "Some Names Stay Forever",
      text: `Some people come into your life quietly… and leave silently. 
But their name never really leaves your heart. 

Muskan… it’s strange how one name can hold so many memories. 
Even now, in the middle of random moments, my thoughts still find you.

Maybe we were never meant to stay forever… 
but you became a forever feeling inside me.`
    },
    {
      title: "Distance but Not Apart",
      text: `Distance changes everything… but not how I feel.

No matter how far life goes, Muskan, 
there is still a part of me that waits without expectations.

Not for messages… not for moments… 
just for the feeling that once felt like home.`
    },
    {
      title: "Unfinished Story",
      text: `Some stories don’t need endings to be real.

We never became what we once imagined… 
but what we had was honest.

Muskan, maybe we were just a chapter… 
but for me, you were the part I never wanted to finish.`
    }
  ];

  const loveImages = [
    "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800",
    "https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=800",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800",
    "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800"
  ];

  const loveCaptions = [
    "When Everything Felt Right ❤️",
    "A Moment I Never Wanted to End 🌙",
    "Between Silence and Heartbeats 💖",
    "The Memory That Still Stays 🤍"
  ];

  return (
    <div
      style={{
        color: "white",
        padding: "15px",
        paddingBottom: "100px"
      }}
    >

      {/* 💌 MUSKAN QUOTE */}
      <div
        style={{
          background: "linear-gradient(135deg, #ff4d6d, #1a1a2e)",
          padding: "20px",
          borderRadius: "14px",
          marginBottom: "20px",
          textAlign: "center"
        }}
      >
        <p style={{ fontStyle: "italic", lineHeight: "1.6" }}>
          “Muskan…  
          you were never just a part of my life,  
          you became the part I never knew how to replace.  

          Even when everything changed,  
          my heart never learned how to unfeel you.  

          Maybe we don’t talk anymore…  
          but somewhere between silence and memories,  
          you still exist —  
          as a feeling I carry every day.”
        </p>
      </div>

      {/* 💖 LOVE STORIES */}
      <h2 style={{ color: "#ff4d6d" }}>💖 Love Stories</h2>

      {stories.map((s, i) => (
        <div
          key={i}
          style={{
            background: "#111",
            padding: "15px",
            borderRadius: "12px",
            marginBottom: "15px"
          }}
        >
          <h3>{s.title}</h3>
          <p style={{ lineHeight: "1.6", opacity: 0.9 }}>
            {s.text}
          </p>
        </div>
      ))}

      {/* 📸 LOVE IMAGES */}
      <h3 style={{ marginTop: "25px" }}>📸 Love Moments</h3>

      <div
        style={{
          display: "flex",
          gap: "10px",
          overflowX: "auto",
          paddingBottom: "10px"
        }}
      >
        {loveImages.map((img, i) => (
          <div
            key={i}
            style={{
              minWidth: "220px",
              background: "#111",
              borderRadius: "12px",
              padding: "10px",
              flexShrink: 0
            }}
          >
            <img
              src={img}
              style={{
                width: "100%",
                height: "140px",
                objectFit: "cover",
                borderRadius: "10px"
              }}
            />

            <p style={{ fontSize: "12px", opacity: 0.8 }}>
              {loveCaptions[i]}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}