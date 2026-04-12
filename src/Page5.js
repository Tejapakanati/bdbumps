import { useState, useEffect, useRef } from "react";
import "./Page5.css";

const fullText = `
Dear Papa
You carry a kind of sweetness that doesn't shout for attention.
It simply exists, quietly touching every person lucky enough to be in your orbit.

The way you care,
The way you show up,
The way you make others feel seen without even trying — that is not ordinary.
That is a rare and beautiful thing.

You deserve celebrations that match your soul — big, bright, and full of love.

Happy Birthday. Keep shining, always. 💫
`;

function LetterPage({ onNext }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [typingDone, setTypingDone] = useState(false);

  const audioRef = useRef(null);

  // 🎵 MUSIC (START ONLY WHEN LETTER OPENS)
  useEffect(() => {
    if (!open) return;

    const audio = new Audio("/darling.mp3"); // 👉 put file in /public
    audio.loop = true;
    audio.volume = 0.6;

    audioRef.current = audio;

    audio.play().catch(() => {
      console.log("Autoplay blocked - waiting for user interaction");
      if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    });

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [open]);

  // ✍️ TYPEWRITER EFFECT
  useEffect(() => {
    if (!open) return;

    let i = 0;

    const interval = setInterval(() => {
      setText(fullText.slice(0, i + 1));
      i++;

      if (i === fullText.length) {
        clearInterval(interval);
        setTypingDone(true);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [open]);

  return (
    <div className="page5-wrapper">
      <div className="page5-card">
      {!open ? (
        <div className="container">

          {/* 💌 Envelope */}
          <div className="envelope" onClick={() => setOpen(true)}>
            <span className="heart">💌</span>
            <span className="handshake">🤝</span>
          </div>

          <p className="text">Tap to open your letter</p>

        </div>
      ) : (
        <div className="letter-box">

          <h1 className="title">💖 Happy Birthday 💖</h1>

          <p className="letter-text">
            {text}
            {!typingDone && <span className="cursor">|</span>}
          </p>

          {typingDone && (
            <button className="romantic-btn" onClick={onNext}>
              Final
            </button>
          )}

        </div>
      )}
    </div>
    </div>
  );
}

export default LetterPage;