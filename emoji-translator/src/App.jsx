import React, { useState } from "react";

const emojiDictionary = {
  "😊": "Happy",
  "❤️": "Love",
  "😡": "Angry",
  "😢": "Sad",
  "😂": "Laughing",
  "🔥": "Fire",
  "🤔": "Thinking",
  "😴": "Sleepy",
};

const App = () => {
  const [selectedEmoji, setSelectedEmoji] = useState("");
  const [meaning, setMeaning] = useState("");

  const handleChange = (e) => {
    const emoji = e.target.value;
    setSelectedEmoji(emoji);
    setMeaning(emojiDictionary[emoji] || "Meaning not found");
  };

  return (
    <div className="app" style={styles.container}>
      <h1 style={styles.title}>🙂 Emoji Translator</h1>

      <select value={selectedEmoji} onChange={handleChange} style={styles.dropdown}>
        <option value="">Select an Emoji</option>
        {Object.keys(emojiDictionary).map((emoji) => (
          <option key={emoji} value={emoji}>
            {emoji}
          </option>
        ))}
      </select>

      {meaning && (
        <p style={styles.meaning}>
          <span style={styles.emoji}>{selectedEmoji}</span> means <b>{meaning}</b>
        </p>
      )}
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
    fontFamily: "Poppins, sans-serif",
  },
  title: {
    fontSize: "2rem",
    color: "#333",
  },
  dropdown: {
    fontSize: "1.2rem",
    padding: "10px 20px",
    marginTop: "20px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    cursor: "pointer",
  },
  meaning: {
    marginTop: "30px",
    fontSize: "1.4rem",
  },
  emoji: {
    fontSize: "2rem",
  },
};

export default App;
