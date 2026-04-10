import { useState } from "react";
import "./Page3.css";

function Page3({ onNext }) {
  const videos = [
    "/videos/v1.mp4",
    "/videos/v2.mp4",
    "/videos/v3.mp4",
    "/videos/v4.mp4",
    "/videos/v5.mp4",
    "/videos/v6.mp4"
  ];

  const [currentVideo, setCurrentVideo] = useState(0);
  const [allCompleted, setAllCompleted] = useState(false);

  const handleVideoEnd = () => {
    if (currentVideo < videos.length - 1) {
      setCurrentVideo((prev) => prev + 1);
    } else {
      setAllCompleted(true);
    }
  };

  return (
    <div className="page3">
      <h1>💖 Special Wishes 💖</h1>

      <video
        key={currentVideo}
        src={videos[currentVideo]}
        autoPlay
        controls
        onEnded={handleVideoEnd}
        className="video-player"
      />

      {/* NORMAL NEXT BUTTON (AFTER COMPLETION) */}
      {allCompleted && (
        <button className="next-btn" onClick={onNext}>
          Move to Next Page 💖
        </button>
      )}

      {/* 🧪 TEST BUTTON (ALWAYS VISIBLE) */}
      <button
        style={{
          marginTop: "10px",
          background: "gray",
          color: "white",
          padding: "10px 15px",
          borderRadius: "8px"
        }}
        onClick={onNext}
      >
        Skip to Page 4 (Test)
      </button>
    </div>
  );
}

export default Page3;