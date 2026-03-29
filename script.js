const apiKey = "d6fd2161c08ca7b2ece51cbe4b0ccab0";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherBox = document.querySelector(".weather");
const weatherIcon = document.querySelector(".weather-icon");
const errorMessage = document.querySelector(".error-message");

const tempEl = document.querySelector(".temp");
const cityEl = document.querySelector(".city");
const countryDateEl = document.querySelector(".country-date");
const humidityEl = document.querySelector(".humidity");
const windEl = document.querySelector(".wind");
const feelsLikeEl = document.querySelector(".feels-like");
const conditionEl = document.querySelector(".condition");

const weatherImages = {
  Clouds: "images/cloudy.png",
  Clear: "images/clear.png",
  Drizzle: "images/drizzle.png",
  Rain: "images/rainy.png",
  Mist: "images/mist.png",
  Snow: "images/snow.png",
  Thunderstorm: "images/storm.png",
  Haze: "images/mist.png",
  Smoke: "images/mist.png"
};

function getCurrentDateTime() {
  const now = new Date();
  return now.toLocaleString("en-PK", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

async function checkWeather(city) {
  if (!city.trim()) {
    errorMessage.textContent = "Please enter a city name.";
    weatherBox.classList.add("hidden");
    return;
  }

  errorMessage.textContent = "";
  searchBtn.disabled = true;

  try {
    const response = await fetch(`${apiUrl}${city}&appid=${apiKey}`);
    const data = await response.json();

    if (Number(data.cod) !== 200) {
      errorMessage.textContent = "City not found. Please enter a valid city.";
      weatherBox.classList.add("hidden");
      return;
    }

    tempEl.textContent = `${Math.round(data.main.temp)}°C`;
    cityEl.textContent = `${data.name}, ${data.sys.country}`;
    countryDateEl.textContent = `Updated: ${getCurrentDateTime()}`;
    humidityEl.textContent = `${data.main.humidity}%`;
    windEl.textContent = `${(data.wind.speed * 3.6).toFixed(1)} km/h`;
    feelsLikeEl.textContent = `${Math.round(data.main.feels_like)}°C`;
    conditionEl.textContent = data.weather[0].main;

    const weatherMain = data.weather[0].main;
    weatherIcon.src = weatherImages[weatherMain] || "images/default.png";

    weatherBox.classList.remove("hidden");
    searchBox.value = "";
  } catch (error) {
    console.log("Error:", error);
    errorMessage.textContent = "Something went wrong. Please try again later.";
    weatherBox.classList.add("hidden");
  } finally {
    searchBtn.disabled = false;
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});

searchBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    checkWeather(searchBox.value);
  }
});