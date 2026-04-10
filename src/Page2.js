import { useState } from "react";
import "./Page2.css";

function Page2({ onNext }) {
  const [lightsOn, setLightsOn] = useState(false);
  const [decorated, setDecorated] = useState(false);
  const [cakeAdded, setCakeAdded] = useState(false);
  const [cakeCut, setCakeCut] = useState(false);

  return (
    <div className={`page2 ${lightsOn ? "bright" : "dark"}`}>
      <h1>Happy Birthday 💖</h1>

      {!lightsOn && (
        <button onClick={() => setLightsOn(true)}>
          Turn on Lights 💡
        </button>
      )}

      {lightsOn && !decorated && (
        <button onClick={() => setDecorated(true)}>
          Decorate 🎀
        </button>
      )}

      {decorated && !cakeAdded && (
        <button onClick={() => setCakeAdded(true)}>
          Add Cake 🎂
        </button>
      )}

      {cakeAdded && !cakeCut && (
        <button onClick={() => setCakeCut(true)}>
          Cut Cake 🔪
        </button>
      )}

      {decorated && (
        <div className="decorations">
          🎈 🎈 🎈 HAPPY BIRTHDAY 🎉 🎈 🎈 🎈
        </div>
      )}

      {cakeAdded && <div className="cake">🎂</div>}

      {cakeCut && (
        <>
          <h2 className="celebrate">🎊 Yay! Cake Cut! 🎊</h2>

          <button onClick={onNext}>
            Go to Next Page 💖
          </button>
        </>
      )}
    </div>
  );
}

export default Page2;