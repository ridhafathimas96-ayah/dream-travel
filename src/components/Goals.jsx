function Goals() {
  const goals = [
    "Visit all 7 continents.",
    "Try traditional foods in at least 10 different countries.",
    "Learn basic phrases in 5 international languages.",
  ];

  return (
    <section className="container">
      <h2 className="section-title">My Travel Goals</h2>
      <ul className="goals-list">
        {goals.map((goal, index) => (
          <li key={index}>{goal}</li>
        ))}
      </ul>
    </section>
  );
}

export default Goals;
