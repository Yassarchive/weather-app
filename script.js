console.log("JS loaded");

const apiKey = "85c98d57b209da79e7950e33ccd30c05";

document.getElementById("searchBtn").addEventListener("click", getWeather);

async function getWeather() {
  console.log("button clicked");

  const city = document
    .getElementById("cityInput")
    .value
    .trim()
    .toLowerCase();

  if (!city) return;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
  console.log("CITY:", city);

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      document.getElementById("city").innerText = "City not found 😬";
      document.getElementById("temp").innerText = "";
      document.getElementById("desc").innerText = "";
      return;
    }

    // 🌤️ NORMAL UI UPDATE
    document.getElementById("city").innerText = data.name;
    document.getElementById("temp").innerText = data.main.temp + "°C";
    document.getElementById("desc").innerText =
      data.weather[0].description;

    // 🌈 BACKGROUND CHANGE LOGIC (FIXED)
    const weather = data.weather[0].main;

    document.body.classList.remove("clear", "clouds", "rain", "snow", "default");

    switch (weather) {
      case "Clear":
        document.body.classList.add("clear");
        break;

      case "Clouds":
        document.body.classList.add("clouds");
        break;

      case "Rain":
        document.body.classList.add("rain");
        break;

      case "Snow":
        document.body.classList.add("snow");
        break;

      default:
        document.body.classList.add("default");
        break;
    }

  } catch (error) {
    console.log("Error:", error);
  }
}