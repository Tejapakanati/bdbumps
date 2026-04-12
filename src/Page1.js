import { useEffect, useState, useRef } from "react";
import "./Page1.css";

function Page1({ setPage }) {
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [completed, setCompleted] = useState(false);

  const audioRef = useRef(null);

  // ⏳ loader
  useEffect(() => {
    if (progress < 100) {
      const timer = setTimeout(() => {
        setProgress((prev) => prev + 1);
      }, 40);

      return () => clearTimeout(timer);
    } else {
      setCompleted(true);
    }
  }, [progress]);

  // 🎵 audio setup
  useEffect(() => {
    audioRef.current = new Audio("/bg-music.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;
  }, []);

  // 🎵 play / stop music
  useEffect(() => {
    if (!audioRef.current) return;

    if (progress > 0 && progress < 100) {
      audioRef.current.play().catch(() => {});
    }

    if (progress >= 100) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [progress]);

  // 💬 messages
  useEffect(() => {
    if (progress <= 25) {
      setMessage("Gathering the best memories...");
    } else if (progress <= 50) {
      setMessage("Inflating the virtual balloons...");
    } else if (progress <= 75) {
      setMessage("Wrapping your surprises...");
    } else if (progress < 100) {
      setMessage("Almost ready!");
    } else {
      setMessage("Click to Open 🎁");
    }
  }, [progress]);

  const handleClick = () => {
    if (!completed) return;
    if (setPage) setPage(2);
  };

  return (
    <div className="page-wrapper">
      <div className="page1" onClick={handleClick}>
        {/* 🌌 Effects */}
        <div className="stars"></div>
        <div className="particles"></div>

        {/* 💖 Content */}
        <div className="content">
          <h2 className="message">{message}</h2>

          <div className="percentage">{progress}%</div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${progress}%`,
                background: `linear-gradient(to right, #c084fc, ${
                  progress > 70 ? "#ff6b6b" : "#f472b6"
                })`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page1;