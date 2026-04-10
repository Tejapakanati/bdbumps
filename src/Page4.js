import { useState, useEffect, useMemo } from "react";
import "./Page3.css";

function Page3({onNext},setPage) {
  const quotes = useMemo(() => [
    "I know I made mistakes...",
    "Maybe I hurt you...",
    "Maybe I didn't understand you...",
    "But I never stopped caring...",
    "You are too important to me 💔",
    "I'm really sorry...",
    "Please don't stay angry… 🥺",
  ], []);

  const [quoteIndex, setQuoteIndex] = useState(0);
  const [text, setText] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [completedQuotes, setCompletedQuotes] = useState([]);

  useEffect(() => {
    if (quoteIndex < quotes.length) {
      if (charIndex < quotes[quoteIndex].length) {
        const timer = setTimeout(() => {
          setText((prev) => prev + quotes[quoteIndex][charIndex]);
          setCharIndex((prev) => prev + 1);
        }, 50);

        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => {
          setCompletedQuotes((prev) => [...prev, quotes[quoteIndex]]);
          setText("");
          setCharIndex(0);
          setQuoteIndex((prev) => prev + 1);
        }, 1000);

        return () => clearTimeout(timer);
      }
    }
  }, [charIndex, quoteIndex, quotes]);

  return (
    <div className="page3">
      <h1 className="sorry-title">I’m Sorry 💖</h1>

      {completedQuotes.map((q, i) => (
        <p key={i} className="quote">{q}</p>
      ))}

      {quoteIndex < quotes.length && (
        <p className="typing">
          {text}
          <span className="cursor">|</span>
        </p>
      )}

      {quoteIndex === quotes.length && (
        <button onClick={onNext}>
          Continue 💖
        </button>
      )}
    </div>
  );
}

export default Page3;