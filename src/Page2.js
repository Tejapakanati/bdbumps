import { useState, useRef, useEffect } from "react";
import "./Page2.css";

function Page2({ onNext }) {
  const [decorated, setDecorated] = useState(false);
  const [cakeAdded, setCakeAdded] = useState(false);

  const audioRef = useRef(null);

  // 🎵 MUSIC
  useEffect(() => {
    audioRef.current = new Audio("/celebrate.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    audioRef.current.play().catch(() => {});
    return () => audioRef.current?.pause();
  }, []);

  return (
    <div className="page2-wrapper">
      <div className="page2-card">

        {/* 🎀 STEP 1 */}
        {!decorated && (
          <div className="panda-container">
            <img src="/images/panda.png" className="panda-img" alt="panda" />

            <button
              className="next-btn"
              onClick={() => setDecorated(true)}
            >
              Let's Decorate Party 🎀
            </button>
          </div>
        )}

        {/* 🎭 STEP 2 */}
        {decorated && (
          <div className="curtain-wrapper">
            <img src="/images/lights.png" className="curtain-img" alt="lights" />

            {cakeAdded && (
              <div className="cake-overlay">
                <img src="/images/wishes.gif" className="cake-gif" alt="wishes" />
              </div>
            )}
          </div>
        )}

        {/* 🎂 STEP BUTTONS */}
        {decorated && !cakeAdded && (
          <button className="next-btn" onClick={() => setCakeAdded(true)}>
            Click Me
          </button>
        )}

        {cakeAdded && (
          <button className="next-btn" onClick={onNext}>
            Click Me I Will Show Surprise 🎁
          </button>
        )}

      </div>
    </div>
  );
}

export default Page2;