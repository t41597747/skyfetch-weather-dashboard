function WeatherApp() {
    this.apiKey = "4f114df407ad407649d2d500c04a968"; // 🔥 Replace with your real API key

    this.cityInput = document.getElementById("cityInput");
    this.searchBtn = document.getElementById("searchBtn");
    this.weatherContainer = document.getElementById("weather-container");
}

/* ---------------- INIT ---------------- */

WeatherApp.prototype.init = function () {
    this.searchBtn.addEventListener("click", this.handleSearch.bind(this));

    this.cityInput.addEventListener("keypress", (event) => {
        if (event.key === "Enter") {
            this.handleSearch();
        }
    });

    this.showWelcome();
};

/* ---------------- HANDLE SEARCH ---------------- */

WeatherApp.prototype.handleSearch = function () {
    const city = this.cityInput.value.trim();

    if (city === "") {
        this.showError("Please enter a city name.");
        return;
    }

    this.getWeather(city);
    this.cityInput.value = "";
};

/* ---------------- GET WEATHER + FORECAST ---------------- */

WeatherApp.prototype.getWeather = async function (city) {
    try {
        this.showLoading();

        const currentURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric`;
        const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${this.apiKey}&units=metric`;

        const [weatherRes, forecastRes] = await Promise.all([
            axios.get(currentURL),
            axios.get(forecastURL),
        ]);

        const weatherData = weatherRes.data;
        const forecastData = forecastRes.data;

        this.displayWeather(weatherData);

        const processedForecast = this.processForecastData(forecastData);
        this.displayForecast(processedForecast);

    } catch (error) {
        this.showError("City not found. Please try again.");
    }
};

/* ---------------- DISPLAY CURRENT WEATHER ---------------- */

WeatherApp.prototype.displayWeather = function (data) {
    this.weatherContainer.innerHTML = `
        <h2>${data.name}</h2>
        <p>Temperature: ${data.main.temp}°C</p>
        <p>${data.weather[0].description}</p>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />
        <div id="forecast-container" class="forecast-container"></div>
    `;
};

/* ---------------- PROCESS FORECAST ---------------- */

WeatherApp.prototype.processForecastData = function (data) {
    return data.list
        .filter(item => item.dt_txt.includes("12:00:00"))
        .slice(0, 5);
};

/* ---------------- DISPLAY FORECAST ---------------- */

WeatherApp.prototype.displayForecast = function (forecastArray) {
    const forecastContainer = document.getElementById("forecast-container");

    forecastArray.forEach(item => {
        const date = new Date(item.dt_txt);
        const day = date.toLocaleDateString("en-US", { weekday: "short" });

        forecastContainer.innerHTML += `
            <div class="forecast-card">
                <h4>${day}</h4>
                <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png" />
                <p>${item.main.temp}°C</p>
                <p>${item.weather[0].description}</p>
            </div>
        `;
    });
};

/* ---------------- STATES ---------------- */

WeatherApp.prototype.showLoading = function () {
    this.weatherContainer.innerHTML = `
        <div class="spinner"></div>
    `;
};

WeatherApp.prototype.showError = function (message) {
    this.weatherContainer.innerHTML = `
        <p class="error">${message}</p>
    `;
};

WeatherApp.prototype.showWelcome = function () {
    this.weatherContainer.innerHTML = `
        <h2>Welcome to SkyFetch 🌤</h2>
        <p>Search for a city to see the 5-day forecast.</p>
    `;
};

/* ---------------- CREATE INSTANCE ---------------- */

const app = new WeatherApp();
app.init();