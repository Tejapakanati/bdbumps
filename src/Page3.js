import { useState, useEffect, useRef } from "react";
import "./Page3.css";

function Page3({ onNext }) {
  const videos = [
    "/videos/aunty.mp4",
    "/videos/uncle.mp4",
    "/videos/raju.mp4",
    "/videos/grandma.mp4",
    "/videos/grandpa.mp4",
    "/videos/akka.mp4",
    "/videos/karthis.mp4"
  ];

  const [videoIndex, setVideoIndex] = useState(0);
  const [videosDone, setVideosDone] = useState(false);

  const audioRef = useRef(null);

  // 🎵 MUSIC
  useEffect(() => {
    const audio = new Audio("/videos.mp3");
    audio.loop = true;
    audio.volume = 0.3;

    audioRef.current = audio;
    audio.play().catch(() => {});

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  // 🎬 NEXT VIDEO
  const handleVideoEnd = () => {
    if (videoIndex < videos.length - 1) {
      setVideoIndex((prev) => prev + 1);
    } else {
      setVideosDone(true);
      if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
    }
    }
  };

  return (
    <div className="page3-wrapper">
      <div className="page3-card">

        <h1 className="special-title">💖 Special Wishes 💖</h1>

        <div className="video-container">
          <video
            key={videoIndex}
            src={videos[videoIndex]}
            autoPlay
            controls
            onEnded={handleVideoEnd}
            className="video-player"
          />
        </div>

        {videosDone && (
          <button className="next-btn" onClick={onNext}>
            Click Me 💖
          </button>
        )}

      </div>
    </div>
  );
}

export default Page3;