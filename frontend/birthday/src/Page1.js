import "./Page1.css";

function Page1({ progress }) {
  return (
    <div className="loading-page">
      <h1 className="loading-text">
        Your Birthday Surprise is Loading...
      </h1>

      <div className="progress-bar">
        <div
          className="progress"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default Page1;