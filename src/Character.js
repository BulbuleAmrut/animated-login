export default function Character({ color, tall, eye, blink, hidden, emotion }) {
  const mouth = {
    neutral: "M26 52 H54",
    happy: "M26 50 Q40 60 54 50",
    excited: "M26 48 Q40 62 54 48",
    worried: "M26 56 Q40 46 54 56",
  };

  return (
    <div className={`character ${color} ${tall ? "tall" : ""}`}>
      {!hidden && (
        <svg width="80" height="80" viewBox="0 0 80 80">
          {/* LEFT EYE */}
          <ellipse cx="26" cy="30" rx="10" ry={blink ? 1 : 7} fill="#fff" />
          {!blink && <circle cx={26 + eye.x} cy={30 + eye.y} r="4" />}

          {/* RIGHT EYE */}
          <ellipse cx="54" cy="30" rx="10" ry={blink ? 1 : 7} fill="#fff" />
          {!blink && <circle cx={54 + eye.x} cy={30 + eye.y} r="4" />}

          {/* MOUTH */}
          <path d={mouth[emotion]} stroke="#000" strokeWidth="3" fill="none" />
        </svg>
      )}
    </div>
  );
}
