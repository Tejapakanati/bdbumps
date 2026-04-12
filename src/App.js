import { useState } from "react";
import Page1 from "./Page1";
import Page2 from "./Page2";
import Page3 from "./Page3";
import Page4 from "./Page4";
import Page5 from "./Page5";
import "./App.css";

function App() {
  const [page, setPage] = useState(1);

  return (
    <div>
      {page === 1 && <Page1 setPage={setPage} />}
      {page === 2 && <Page2 onNext={() => setPage(3)} />}
      {page === 3 && <Page3 onNext={() => setPage(5)} />}
      
      {page === 4 && <Page4 onNext={() => setPage(1)} />}
      {page === 5 && <Page5 onNext={() => setPage(4)} />}
    </div>
  );
}

export default App;