const apiKey = "d4f114df407ad407649d2d500c04a968";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherContainer = document.getElementById("weather-container");

async function getWeather(city) {
    try {
        showLoading();

        const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = response.data;

        // Restore container structure before filling data
        weatherContainer.innerHTML = `
            <h2 id="city"></h2>
            <p id="temperature"></p>
            <p id="description"></p>
            <img id="icon" />
        `;

        document.getElementById("city").textContent = data.name;

        document.getElementById("temperature").textContent =
            "Temperature: " + data.main.temp + "°C";

        document.getElementById("description").textContent =
            data.weather[0].description;

        const iconCode = data.weather[0].icon;

        document.getElementById("icon").src =
            `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    } catch (error) {
        showError("City not found. Please try again.");
    }
}

function showError(message) {
    weatherContainer.innerHTML = `
        <p class="error">${message}</p>
    `;
}

function showLoading() {
    weatherContainer.innerHTML = `
        <div class="spinner"></div>
    `;
}

searchBtn.addEventListener("click", function () {
    const city = cityInput.value.trim();

    if (city === "") {
        showError("Please enter a city name.");
        return;
    }

    getWeather(city);
    cityInput.value = "";
});

cityInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});