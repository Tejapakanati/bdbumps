import { useState } from "react";
import "./Page2.css";

function Page2({ onNext }) {
  const [decorated, setDecorated] = useState(false);
  const [cakeAdded, setCakeAdded] = useState(false);

  return (
    <div className="page lights-on">
      
      {/* 🎀 Step 1: Decorate button */}
      {!decorated && (
        <div className="center-Button-Decor">
          <button
            className="romantic-btn"
            onClick={() => setDecorated(true)}
          >
            Let's Decorate Birthday Party 🎀
          </button>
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

          

          {/* 🎂 GIF after Add Cake */}
          {cakeAdded && (
            <div className="cake-on-curtain">
              <img
                src="/images/wishes.gif"
                alt="Cake"
                className="cake-gif"
              />
            </div>
          )}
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

      {/* 🎁 Surprise button after Add Cake */}
      {cakeAdded && (
        <div className="center-container">
          <button className="romantic-btn" onClick={onNext}>
            ClickMe 
            I Will show you surprise 🎁
          </button>
        </div>
      )}
    </div>
  );
}

export default Page2;