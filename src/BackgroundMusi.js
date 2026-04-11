import { useEffect, useRef } from "react";

function BackgroundMusic({ currentPage }) {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // change music per page
    if (currentPage === 1) audio.src = "/bg-music.mp3";
    if (currentPage === 2) audio.src = "/page2.mp3";
    if (currentPage === 3) audio.src = "/page3.mp3";
    if (currentPage === 4) audio.src = "/page4.mp3";

    audio.load();
  }, [currentPage]);

  // 🎵 play only after user interaction
  const handlePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.play().catch((err) => {
      console.log("Audio blocked:", err);
    });
  };

  return (
    <>
      <audio ref={audioRef} />

      {/* invisible click trigger */}
      <div onClick={handlePlay} />
    </>
  );
}

export default BackgroundMusic;