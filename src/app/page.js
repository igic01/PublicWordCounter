"use client";

import { useState } from "react";

export default function Home() {
  const [nickname, setNickname] = useState("");
  const [text, setText] = useState("");

  const [wordCount, setWordCount] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setWordCount(null);

    // 1) Basic frontend validation
    if (!nickname.trim()) return setError("Nickname is required");
    if (!text.trim()) return setError("Text is required");

    try {
      setLoading(true);

      //Send to your APi route
      const res = await fetch("/api/word-count", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nickname, text }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong!");
      }

      const data = await res.json();
      setWordCount(data.wordCount);
    } catch (err) {
      setError(err.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1> Word Counter</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="nickname">Nickname</label>
        <input
          id="nickname"
          type="text"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder="Your nickname"
        ></input>

        <label htmlFor="text">Text</label>
        <textarea
          id="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write your text..."
          rows={6}
        ></textarea>

        <button type="submit" disabled={loading}>
          {loading ? "Counting..." : "Send"}
        </button>
      </form>

      {error && <p>{error}</p>}
      {wordCount !== null && <p>Word count: {wordCount}</p>}
    </main>
  );
}
