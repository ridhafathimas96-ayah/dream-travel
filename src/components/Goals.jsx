function Goals() {
  const goals = [
    "Visit all 7 continents at least once.",
    "Try unique local cuisines in 10 different countries.",
    "Learn basic phrases in 5 different languages.",
  ];

  return (
    <section style={{ marginBottom: "30px" }}>
      <h2 style={{ color: "#34495e" }}>My Travel Goals</h2>
      <ul>
        {goals.map((goal, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>{goal}</li>
        ))}
      </ul>
    </section>
  );
}

export default Goals;
