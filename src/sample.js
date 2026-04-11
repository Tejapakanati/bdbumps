import { useState } from "react";
import "./StringLights.css";

export default function Page() {
  const [lightsOn, setLightsOn] = useState(false);

  return (
    <div className="page">

      {/* Button */}
      {!lightsOn && (
        <button onClick={() => setLightsOn(true)}>
          Turn on Lights 💡
        </button>
      )}

      {/* STRING LIGHTS */}
      <div className={`string-lights ${lightsOn ? "on" : ""}`}>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

    </div>
  );
}