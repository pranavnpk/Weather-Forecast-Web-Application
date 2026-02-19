/* ======================================
   NAVIGATION FUNCTIONS
====================================== */

// Welcome → Choose
function goToChoose() {
  window.location.href = "choose.html";
}

// Choose → India Weather
function goIndia() {
  window.location.href = "weather.html?type=india";
}

// Choose → International Weather
function goInternational() {
  window.location.href = "weather.html?type=international";
}

// Back from CHOOSE → WELCOME
function backToWelcome() {
  window.location.href = "index.html";
}

// Back from WEATHER → CHOOSE
function backToChoose() {
  window.location.href = "choose.html";
}

/* ======================================
   READ URL PARAMETER (INDIA / GLOBAL)
====================================== */

const params = new URLSearchParams(window.location.search);
const type = params.get("type"); // "india" or "international"

// Set subtitle text on weather page load
window.onload = function () {
  const weatherTypeText = document.getElementById("weatherType");
  if (!weatherTypeText) return;

  if (type === "india") {
    weatherTypeText.innerText = "🇮🇳 India Weather";
  } else {
    weatherTypeText.innerText = "🌍 International Weather";
  }
};

/* ======================================
   WEATHER FETCH FUNCTION
====================================== */

function getWeather() {
  const cityInput = document.getElementById("city");
  const resultDiv = document.getElementById("result");

  if (!cityInput || !resultDiv) return;

  const city = cityInput.value.trim();

  // Empty input validation
  if (city === "") {
    resultDiv.innerHTML = "<p style='color:red'>❗ Enter a city name</p>";
    return;
  }

  // Loading state
  resultDiv.innerHTML = "⏳ Loading...";

  const apiKey = "2ee642f7e58438cf062fb48cf4eceb19";

  // Query handling
  let query = city;
  if (type === "india") {
    query = `${city},IN`;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      // Error handling
      if (data.cod !== 200) {
        resultDiv.innerHTML = "<p style='color:red'>❌ City not found</p>";
        return;
      }

      /* ==========================
         WEATHER ICON LOGIC
      ========================== */

      const condition = data.weather[0].main;
      let icon = "☁️";

      if (condition === "Clear") icon = "☀️";
      else if (condition === "Clouds") icon = "☁️";
      else if (condition === "Rain") icon = "🌧️";
      else if (condition === "Thunderstorm") icon = "⛈️";
      else if (condition === "Snow") icon = "❄️";
      else if (
        condition === "Mist" ||
        condition === "Haze" ||
        condition === "Fog" ||
        condition === "Smoke"
      ) {
        icon = "🌫️";
      }

      // Success UI
      resultDiv.innerHTML = `
        <h3>${data.name}</h3>
        <div style="font-size:40px">${icon}</div>
        <p>🌡 Temperature: ${data.main.temp} °C</p>
        <p>☁ Condition: ${condition}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
      `;
    })
    .catch(() => {
      resultDiv.innerHTML =
        "<p style='color:red'>⚠️ Error fetching weather data</p>";
    });
}