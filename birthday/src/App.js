import { useState, useEffect } from "react";
import Page1 from "./Page1";
import Page2 from "./Page2";
import Page3 from "./Page3";
import Page4 from "./Page4";
import Page5 from "./Page5";
import "./App.css"

function App() {
  const [page, setPage] = useState(1);
  const [progress, setProgress] = useState(0);

  // PAGE 1 LOADING
  useEffect(() => {
    if (page === 1) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 2;
        });
      }, 80);

      return () => clearInterval(interval);
    }
  }, [page]);

  // AUTO MOVE TO PAGE 2
  useEffect(() => {
    if (progress === 100 && page === 1) {
      const timer = setTimeout(() => {
        setPage(2);
      }, 600);

      return () => clearTimeout(timer);
    }
  }, [progress, page]);

  return (
    <div>
     <div className="floating-container">
  {[...Array(15)].map((_, i) => (
    <div key={i} className="floating-item">
      
      {i % 2 === 0 ? (
        // ❤️ Sketch Heart
        <svg viewBox="0 0 24 24" className="icon">
          <path
            d="M12 21s-6-4.35-9-7.5C-1 9 2 3 7 5c2 .8 3 2.5 5 4.5C14 7.5 15 5.8 17 5c5-2 8 4 4 8.5C18 16.65 12 21 12 21z"
            fill="none"
            stroke="#ff4d6d"
            strokeWidth="2"
          />
        </svg>
      ) : (
        // 🎈 Sketch Balloon
        <svg viewBox="0 0 24 24" className="icon">
          <path
            d="M12 2c4 0 7 3 7 7 0 5-7 10-7 10S5 14 5 9c0-4 3-7 7-7z"
            fill="none"
            stroke="#6a5acd"
            strokeWidth="2"
          />
          <line
            x1="12"
            y1="19"
            x2="12"
            y2="23"
            stroke="#6a5acd"
            strokeWidth="2"
          />
        </svg>
      )}

    </div>
  ))}
</div>

      {page === 1 && (
        <Page1 progress={progress} />
      )}

      {page === 2 && (
        <Page2 onNext={() => setPage(3)} />
      )}

      {page === 3 && (
        <Page3 onNext={() => setPage(4)} />
      )}

      {page === 4 && (
        <Page4 onNext={() => setPage(5)} />
      )}

      {page === 5 && <Page5 />}

    </div>
  );
}

export default App;