function Destinations() {
  const destinations = [
    {
      city: "Paris",
      country: "France",
      region: "Europe",
      attraction: "Eiffel Tower",
      reason:
        "Paris attracts me because of its romantic atmosphere and amazing art museums like the Louvre.",
    },
    {
      city: "Kyoto",
      country: "Japan",
      region: "Asia",
      attraction: "Fushimi Inari Shrine",
      reason:
        "I want to experience Japanese culture, beautiful temples, cherry blossoms, and peaceful gardens.",
    },
    {
      city: "New York",
      country: "USA",
      region: "North America",
      attraction: "Statue of Liberty",
      reason:
        "The fast-paced city life, skyscrapers, and vibrant culture make New York exciting to me.",
    },
    {
      city: "Maldives",
      country: "Maldives",
      region: "Indian Ocean",
      attraction: "Water Villas",
      reason:
        "Crystal clear water, white beaches, and peaceful island life make it a dream vacation spot.",
    },
  ];

  return (
    <section style={{ marginBottom: "30px" }}>
      <h2 style={{ color: "#34495e" }}>Dream Destinations</h2>

      {destinations.map((place, index) => (
        <div
          key={index}
          style={{
            background: "#f7f7f7",
            padding: "15px",
            marginTop: "15px",
            borderRadius: "8px",
          }}
        >
          <h3>{place.city}, {place.country}</h3>
          <p><strong>Region:</strong> {place.region}</p>
          <p><strong>Main Attraction:</strong> {place.attraction}</p>
          <p>{place.reason}</p>
        </div>
      ))}
    </section>
  );
}

export default Destinations;
