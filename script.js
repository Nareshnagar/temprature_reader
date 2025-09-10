async function getWeather() {
  const location = document.getElementById("locationInput").value.trim();
  const resultDiv = document.getElementById("weatherResult");

  if (!location) {
    resultDiv.innerHTML = "Please enter a location.";
    return;
  }

  const apiKey = "f82086d6e4dc4302805135608253006";
  const apiUrl = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error("Location not found");

    const data = await response.json();
    const temperature = data.current.temp_c;
    const condition = data.current.condition.text;
    const icon = data.current.condition.icon;

    resultDiv.innerHTML = `
      <h2>${data.location.name}, ${data.location.country}</h2>
      <img src="https:${icon}" alt="weather icon">
      <p><strong>Temperature:</strong> ${temperature}°C</p>
      <p><strong>Condition:</strong> ${condition}</p>
    `;
  } catch (error) {
    resultDiv.innerHTML = "❌ Could not retrieve weather data. Please try a valid location.";
  }
}
