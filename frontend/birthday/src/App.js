import { useState, useEffect } from "react";
import Page1 from "./Page1";
import Page2 from "./Page2";
import Page3 from "./Page3";
import Page4 from "./Page4";
import Page5 from "./Page5";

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