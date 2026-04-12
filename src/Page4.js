import { useState, useEffect, useMemo, useRef } from "react";
import "./Page4.css";

function Page3({ onNext }) {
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
  const [finished, setFinished] = useState(false);
  const [showBirthday, setShowBirthday] = useState(false);

  const audioRef = useRef(null);

  // 🎵 MUSIC START
  useEffect(() => {
    const audio = new Audio("/sorry_YwccHZSz.mp3");
    audio.loop = true;
    audio.volume = 0.6;

    audioRef.current = audio;

    audio.play().catch(() => {
      console.log("Autoplay blocked");
    });

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  // ✍️ TYPEWRITER
  useEffect(() => {
    if (finished) return;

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

    // ✅ LAST QUOTE FINISHED
    if (quoteIndex === quotes.length) {
      setFinished(true);

      const timer = setTimeout(() => {
        setShowBirthday(true);

        // 🎵 STOP MUSIC AFTER 15 SEC
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        }

        // optional: auto next page
        // onNext?.();

      }, 15000); // 15 seconds

      return () => clearTimeout(timer);
    }
  }, [charIndex, quoteIndex, quotes, finished]);

  return (
  <div className="page4-wrapper">
    <div className="page4-card">

      {showBirthday ? (
        <div className="birthday-screen">
          <h1>💖 Happy Birthday 💖</h1>
        </div>
      ) : (
        <div className="sorry-container">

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

        </div>
      )}

    </div>
  </div>

  );
}

export default Page3;