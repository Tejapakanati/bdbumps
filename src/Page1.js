import { useEffect, useState } from "react";
import "./Page1.css";

function Page1({ setPage, startMusic }) {  // ← Added startMusic as prop
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");

  // ⏳ loader
  useEffect(() => {
    if (progress < 100) {
      const timer = setTimeout(() => {
        setProgress((prev) => prev + 1);
      }, 40);

      return () => clearTimeout(timer);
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

  // 🎯 Handle click - Start music THEN change page
  const handleClick = () => {
    if (progress === 100) {
      startMusic();  // ← Start music first
      setTimeout(() => {
        setPage(2);  // ← Small delay to ensure music starts
      }, 100);
    }
  };

  return (
    <div className="page1" onClick={handleClick}>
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
  );
}

export default Page1;