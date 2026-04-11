import React from "react";
import "./createphotoframe.css";

const photos = [
  "/images/img1.png",
  "/images/img2.png",
  "/images/img3.png",
  "/images/img4.png",
  "/images/img5.png",
  "/images/img6.png",
];

function CreatePhotoFrames() {
  return (
    <div className="photo-frame-container">

      {photos.map((img, index) => {
        const isLeft = index < 3;

        return (
          <div
            className="photo-frame"
            key={index}
            style={{
              "--r": `${Math.random() * 10 - 5}deg`,
              top: `${Math.random() * 70 + 10}%`,
              left: isLeft ? `${Math.random() * 15 + 5}%` : "auto",
              right: !isLeft ? `${Math.random() * 15 + 5}%` : "auto",
            }}
          >
            <img src={img} alt={`photo-${index}`} />
          </div>
        );
      })}

    </div>
  );
}

export default CreatePhotoFrames;