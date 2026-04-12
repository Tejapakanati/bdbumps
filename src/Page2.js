import { useState, useRef, useEffect } from "react";
import "./Page2.css";

function Page2({ onNext }) {
  const [decorated, setDecorated] = useState(false);
  const [cakeAdded, setCakeAdded] = useState(false);
  const [photos, setPhotos] = useState([]);
  const [showPhotos, setShowPhotos] = useState(true);

  const audioRef = useRef(null);

  // 🎵 MUSIC
  useEffect(() => {
    audioRef.current = new Audio("/celebrate.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    audioRef.current.play().catch(() => {});
    return () => audioRef.current?.pause();
  }, []);

  // 🎞️ PHOTOS
  useEffect(() => {
    const leftPhotos = Array.from({ length: 3 }).map(() => ({
      side: "left",
      top: Math.random() * 70 + 10,
      left: Math.random() * 15 + 5,
    }));

    const rightPhotos = Array.from({ length: 3 }).map(() => ({
      side: "right",
      top: Math.random() * 70 + 10,
      right: Math.random() * 15 + 5,
    }));

    setPhotos([...leftPhotos, ...rightPhotos]);
  }, []);

  return (
    <div className="page2-wrapper">

      <div className="page2-card">

        {/* 🎞️ floating photos */}
        {showPhotos && (
          <div className="cinematic-scene">
            <div className="center-frame"></div>

            {photos.map((p, i) => (
              <div
                key={i}
                className="photo"
                style={{
                  top: `${p.top}%`,
                  left: p.side === "left" ? `${p.left}%` : "auto",
                  right: p.side === "right" ? `${p.right}%` : "auto",
                  animationDelay: `${Math.random()}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* 🎀 STEP 1 */}
        {!decorated && (
          <div className="panda-container">
            <img src="/images/panda.png" className="panda-img" alt="panda" />

            <button
              className="next-btn"
              onClick={() => {
                setDecorated(true);
                setShowPhotos(false);
              }}
            >
              Let's Decorate Party 🎀
            </button>
          </div>
        )}

        {/* 🎭 STEP 2 */}
        {decorated && !cakeAdded && (
          <>
            <div className="curtain-wrapper">
              <img src="/images/lights.png" className="lights-img" alt="lights" />
            </div>

            <button
              className="next-btn"
              onClick={() => setCakeAdded(true)}
            >
              Click Me
            </button>
          </>
        )}

        {/* 🎂 STEP 3 */}
        {cakeAdded && (
          <>
            <div className="cake-on-curtain">
              <img src="/images/wishes.gif" className="cake-gif" alt="wishes" />
            </div>

            <button className="next-btn" onClick={onNext}>
              Click Me I Will Show Surprise 🎁
            </button>
          </>
        )}

      </div>
    </div>
  );
}

export default Page2;