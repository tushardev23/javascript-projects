const form = document.querySelector("form");
const input = document.querySelector("#city");
const status = document.querySelector("#status");
const result = document.querySelector("#result");
const title = result.querySelector("h2");
const temperature = result.querySelector(".temperature");
const condition = result.querySelector(".condition");
const details = result.querySelector(".details");
const searchButton = form.querySelector("button");
const unit = document.querySelector("#unit");
const forecastList = document.querySelector("#forecast-days");
const forecastEmpty = document.querySelector("#forecast-empty");
const recentSection = document.querySelector("#recent");
const recentCities = document.querySelector("#recent-cities");
const clearRecent = document.querySelector("#clear-recent");
const storageKey = "weather-recent-cities";
let lastWeather = null;
let recent = loadRecent();

function loadRecent() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(saved)
      ? saved.filter(city => typeof city === "string" && city.trim()).slice(0, 3)
      : [];
  } catch {
    return [];
  }
}

function saveRecent() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(recent));
  } catch {
    // Recent searches still work until the page is closed.
  }
}

function showRecent() {
  recentCities.textContent = "";
  recentSection.hidden = recent.length === 0;

  for (const city of recent) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = city;
    button.addEventListener("click", () => {
      if (searchButton.disabled) return;
      input.value = city;
      form.requestSubmit();
    });
    recentCities.append(button);
  }
}

function rememberCity(city) {
  // Use the typed city so tapping it repeats the same geocoding search.
  recent = [city, ...recent.filter(
    saved => saved.toLowerCase() !== city.toLowerCase()
  )].slice(0, 3);
  saveRecent();
  showRecent();
}

clearRecent.addEventListener("click", () => {
  recent = [];
  saveRecent();
  showRecent();
  input.focus();
});

showRecent();

function setStatus(message, isError = false) {
  status.textContent = message;
  status.classList.toggle("error", isError);
}

function describeWeather(code) {
  if (code === 0) return "Clear sky";
  if (code === 1) return "Mainly clear";
  if (code === 2) return "Partly cloudy";
  if (code === 3) return "Overcast";
  if ([45, 48].includes(code)) return "Foggy";
  if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
  if ([61, 63, 65, 66, 67].includes(code)) return "Rainy";
  if ([71, 73, 75, 77].includes(code)) return "Snowy";
  if ([80, 81, 82].includes(code)) return "Rain showers";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";
  return "Weather update";
}

// Keep the original Celsius values and convert only when displaying them.
function formatTemperature(celsius) {
  if (!Number.isFinite(celsius)) return "—";
  const value = unit.value === "F" ? celsius * 9 / 5 + 32 : celsius;
  return Math.round(value) + "°" + unit.value;
}

function showForecast(days) {
  forecastList.textContent = "";
  forecastEmpty.hidden = days.length > 0;

  for (const day of days) {
    const date = new Date(day.date + "T00:00:00Z").toLocaleDateString("en-IN", {
      weekday: "short", day: "numeric", month: "short", timeZone: "UTC"
    });
    const row = document.createElement("li");
    const name = document.createElement("strong");
    const summary = document.createElement("span");
    const range = document.createElement("span");

    name.textContent = date;
    summary.textContent = describeWeather(day.code);
    range.textContent =
      "Low " + formatTemperature(day.low) + " · High " + formatTemperature(day.high);

    row.append(name, summary, range);
    forecastList.append(row);
  }
}

function showWeather(city, weather) {
  title.textContent = city;
  temperature.textContent = formatTemperature(weather.temperature);
  condition.textContent = describeWeather(weather.code);
  details.textContent =
    "Feels like " + formatTemperature(weather.feelsLike) + " · Wind " +
    Math.round(weather.wind) + " km/h";
  showForecast(weather.days);
  result.hidden = false;
}

async function findWeather(city) {
  const placeResponse = await fetch(
    "https://geocoding-api.open-meteo.com/v1/search?name=" +
      encodeURIComponent(city) + "&count=1&language=en&format=json"
  );
  if (!placeResponse.ok) throw Error("City search failed");

  const places = await placeResponse.json();
  if (!places.results?.length) throw Error("City not found");

  const place = places.results[0];
  const forecastResponse = await fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=" +
      place.latitude + "&longitude=" + place.longitude +
      "&current=temperature_2m,apparent_temperature,wind_speed_10m,weather_code" +
      "&daily=temperature_2m_min,temperature_2m_max,weather_code&forecast_days=3&timezone=auto"
  );
  if (!forecastResponse.ok) throw Error("Weather request failed");

  const forecast = await forecastResponse.json();
  const daily = forecast.daily;
  // The API returns daily values in parallel arrays, with one index per date.
  const days = (daily?.time || []).map((date, index) => ({
    date,
    low: daily.temperature_2m_min?.[index],
    high: daily.temperature_2m_max?.[index],
    code: daily.weather_code?.[index]
  }));

  return {
    city: place.name + (place.country ? ", " + place.country : ""),
    temperature: forecast.current.temperature_2m,
    feelsLike: forecast.current.apparent_temperature,
    wind: forecast.current.wind_speed_10m,
    code: forecast.current.weather_code,
    days
  };
}

unit.addEventListener("change", () => {
  if (lastWeather) showWeather(lastWeather.city, lastWeather);
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = input.value.trim();
  if (!city || searchButton.disabled) return;

  searchButton.disabled = true;
  lastWeather = null;
  result.hidden = true;
  setStatus("Searching...");

  try {
    lastWeather = await findWeather(city);
    showWeather(lastWeather.city, lastWeather);
    rememberCity(city);
    setStatus("Updated just now.");
  } catch (error) {
    setStatus(error.message, true);
  } finally {
    searchButton.disabled = false;
  }
});
