function Destinations() {
  const destinations = [
    {
      city: "Paris",
      country: "France",
      region: "Europe",
      attraction: "Eiffel Tower",
      reason:
        "Paris inspires me with its artistic charm, iconic architecture, and romantic streets.",
    },
    {
      city: "Kyoto",
      country: "Japan",
      region: "Asia",
      attraction: "Fushimi Inari Shrine",
      reason:
        "Its peaceful temples, cherry blossoms, and rich traditions make Kyoto a dream escape.",
    },
    {
      city: "New York",
      country: "USA",
      region: "North America",
      attraction: "Statue of Liberty",
      reason:
        "The energy, skyscrapers, and diversity of New York excite me like no other city.",
    },
    {
      city: "Maldives",
      country: "Maldives",
      region: "Indian Ocean",
      attraction: "Water Villas",
      reason:
        "Clear blue waters, beaches, and relaxing island vibes make it a perfect paradise.",
    },
  ];

  return (
    <section className="container">
      <h2 className="section-title">Dream Destinations</h2>

      {destinations.map((place, index) => (
        <div className="card" key={index}>
          <h3>
            {place.city}, {place.country}
          </h3>
          <p><strong>Region:</strong> {place.region}</p>
          <p><strong>Main Attraction:</strong> {place.attraction}</p>
          <p>{place.reason}</p>
        </div>
      ))}
    </section>
  );
}

export default Destinations;
