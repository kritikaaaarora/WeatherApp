function checkWeather() {
  const city = document.getElementById("cityInput").value;
  const cityName = document.getElementById("city");
  const weatherText = document.getElementById("weather");
  const moodText = document.getElementById("mood");

  if (city === "") {
    alert("Enter a city name 🙄");
    return;
  }

  const weatherOptions = ["winters ☀️", "Cloudy ☁️", "Rainy 🌧️", "Windy 🌬️"];
  const moods = {
    "winters ☀️": "Perfect day to smile 😄",
    "Cloudy ☁️": "Feeling calm and lazy 😌",
    "Rainy 🌧️": "Mood: Netflix & chai ☕",
    "Windy 🌬️": "Fresh vibes only 🌿"
  };

  const randomWeather = weatherOptions[Math.floor(Math.random() * weatherOptions.length)];

  cityName.innerText = city;
  weatherText.innerText = randomWeather;
  moodText.innerText = moods[randomWeather];
}
