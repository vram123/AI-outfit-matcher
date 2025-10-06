"use client";
import { useState } from "react";

export default function HomePage() {
  const [top, setTop] = useState("");
  const [bottom, setBottom] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const colorMatches = {
    white: ["black", "navy", "gray"],
    black: ["white", "beige", "light blue"],
    blue: ["khaki", "white", "gray"],
    red: ["black", "white", "navy"],
    green: ["brown", "white", "black"]
  };

  const handleSubmit = () => {
    if (!top || !bottom) {
      setSuggestion("Please select both top and bottom types.");
      return;
    }

    const matches =
      colorMatches[top.toLowerCase()] || ["neutral colors"];
    setSuggestion(`Best matches: ${matches.join(", ")} ${bottom}.`);
  };

  return (
    <div className="container">
      <h1>AI Outfit Matcher 👕👖</h1>

      <label>Top Type:</label>
      <select value={top} onChange={(e) => setTop(e.target.value)}>
        <option value="">-- Select --</option>
        <option value="white">White Shirt</option>
        <option value="black">Black T-Shirt</option>
        <option value="blue">Blue Shirt</option>
        <option value="red">Red T-Shirt</option>
        <option value="green">Green Shirt</option>
      </select>

      <label>Bottom Type:</label>
      <select value={bottom} onChange={(e) => setBottom(e.target.value)}>
        <option value="">-- Select --</option>
        <option value="pants">Pants</option>
        <option value="shorts">Shorts</option>
      </select>

      <button onClick={handleSubmit}>Get Outfit Suggestion</button>

      {suggestion && <div className="result">{suggestion}</div>}
    </div>
  );
}
