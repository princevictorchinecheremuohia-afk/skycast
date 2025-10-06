// api/weather.js
export default async function handler(req, res) {
  const city = req.query.q; // Get the city name from the request

  if (!city) {
    return res.status(400).json({ error: "City name is required." });
  }

  const apiKey = process.env.WEATHER_API_KEY; // read the key securely from environment
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: "City not found!" });
    }

    // Return the data back to the browser
    res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching weather:", error);
    res.status(500).json({ error: "Something went wrong on the server." });
  }
}
