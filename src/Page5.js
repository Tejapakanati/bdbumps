import { useState, useEffect } from "react";
import "./Page5.css";

const fullText = `Today is not just a special day… it’s the day someone truly amazing came into this world.

I hope your life becomes full of happiness, success, and love.
You deserve all the best moments in the world 🎂✨

Always smile, always shine 💫`;

function LetterPage({ onNext }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setText(fullText.slice(0, i + 1));
      i++;

      if (i === fullText.length) {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="letter-page">

      {!open ? (
        <div className="container">
          <div className="card">
            <div className="envelope" onClick={() => setOpen(true)}>
              <span className="heart">💌</span>
              <span className="handshake">🤝</span>
            </div>
            <p className="text">Tap to open your letter</p>
          </div>
        </div>
      ) : (
        <div className="letter-box">

          <h1 className="title">💖 Happy Birthday 💖</h1>

          <p className="letter-text">
            {text}
            <span className="cursor">|</span>
          </p>
          {text.length === fullText.length && (
            <button className="romantic-btn" onClick={onNext}>
              Next Surprise 💖
            </button>
          )}

        </div>
      )}

    </div>
  );
}

export default LetterPage;