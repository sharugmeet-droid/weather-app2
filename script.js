const API_KEY = "53cedde1b931036ffc002d9e46dfcef9";

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) return alert("Please enter a city name");

  const weatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
  const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`;

  const weatherRes = await fetch(weatherURL);
  const weatherData = await weatherRes.json();

  const forecastRes = await fetch(forecastURL);
  const forecastData = await forecastRes.json();

  displayWeather(weatherData);
  displayForecast(forecastData);
}

function displayWeather(data) {
  document.getElementById("weatherResult").innerHTML = `
    <div class="weather-card">
      <h2>${data.name}</h2>
      <p>🌡️ Temp: ${data.main.temp}°C</p>
      <p>☁️ Weather: ${data.weather[0].description}</p>
      <p>💨 Wind: ${data.wind.speed} m/s</p>
    </div>
  `;
}

function displayForecast(data) {
  const forecastDiv = document.getElementById("forecast");
  forecastDiv.innerHTML = "<h3>5-Day Forecast</h3><div class='forecast'></div>";

  const forecastContainer = forecastDiv.querySelector(".forecast");

  for (let i = 0; i < data.list.length; i += 8) {
    const day = data.list[i];
    forecastContainer.innerHTML += `
      <div>
        <p>${new Date(day.dt_txt).toDateString().slice(0, 3)}</p>
        <p>${day.main.temp}°C</p>
      </div>
    `;
  }
}
