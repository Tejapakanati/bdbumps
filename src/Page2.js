import { useState, useRef, useEffect } from "react";
import "./Page2.css";

function Page2({ onNext }) {
  const [decorated, setDecorated] = useState(false);
  const [cakeAdded, setCakeAdded] = useState(false);
  const [photos, setPhotos] = useState([]);
  const [showPhotos, setShowPhotos] = useState(true);

  const audioRef = useRef(null);

  // 🎵 Play music when page opens
  useEffect(() => {
    audioRef.current = new Audio("/celebrate.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    audioRef.current.play().catch(() => {
      console.log("Autoplay blocked");
    });

    return () => {
      audioRef.current.pause();
    };
  }, []);

  // 🎞️ Generate random photos ON PAGE LOAD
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
    <div className="page lights-on">

      {/* 🎞️ PHOTO FRAMES (VISIBLE ONLY BEFORE CLICK) */}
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

      {/* 🎀 Step 1: Decorate button */}
      {!decorated && (
        <div className="panda-container">

          <img
            src="/images/photo-bg.jpeg"
            alt="background"
            className="bg-image"
          />

          <div className="center-Button-Decor">

            <div className="panda-wrapper">

              <img
                src="/images/panda.png"
                alt="panda"
                className="panda-img"
              />

              <button
                className="romantic-btn"
                onClick={() => {
                  setDecorated(true);
                  setShowPhotos(false); // 🎯 hide photos on click
                }}
              >
                Let's Decorate Party 🎀
              </button>

            </div>

          </div>

        </div>
      )}

      {/* 🎭 Step 2: Curtain */}
      {decorated && (
        <div className="curtain-wrapper">
          <img
            src="/images/lights.png"
            alt="Curtain"
            className="curtain-img"
          />
        </div>
      )}

      {/* 🎂 Add Cake button */}
      {decorated && !cakeAdded && (
        <div className="center-container">
          <button
            className="romantic-btn"
            onClick={() => setCakeAdded(true)}
          >
            ClickMe
          </button>
        </div>
      )}

      {/* 🎂 GIF */}
      {cakeAdded && (
        <div className="cake-on-curtain">
          <img
            src="/images/wishes.gif"
            alt="Cake"
            className="cake-gif"
          />
        </div>
      )}

      {/* 🎁 NEXT BUTTON */}
      {cakeAdded && (
        <div className="center-container">
          <button className="romantic-btn" onClick={onNext}>
            ClickMe I Will show you surprise 🎁
          </button>
        </div>
      )}

    </div>
  );
}

export default Page2;