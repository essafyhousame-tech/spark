export default function StreakCard() {
  return (
    <div className="card streak">
      <h3>5 days in a row ⚡</h3>
      <p>You're on a roll, keep the momentum!</p>

      <div className="days">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <span key={i} className={i < 5 ? "active" : ""}>
            {d}
          </span>
        ))}
      </div>
    </div>
  );
}