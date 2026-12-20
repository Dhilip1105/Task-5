
const get = id => document.getElementById(id);

let locations = [];
let requestId = 0;

function weatherInfo(code) {
    if (code === 0) {
        return ["Clear Sky", "☀️"];
    }

    if (code === 1 || code === 2) {
        return ["Partly Cloudy", "🌤️"];
    }

    if (code === 3) {
        return ["Overcast", "☁️"];
    }

    if (code === 45 || code === 48) {
        return ["Foggy", "🌫️"];
    }

    if ([51, 53, 55, 56, 57].includes(code)) {
        return ["Drizzle", "🌦️"];
    }

    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return ["Rain", "🌧️"];
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return ["Snow", "❄️"];
    }

    if ([95, 96, 99].includes(code)) {
        return ["Thunderstorm", "⛈️"];
    }

    return ["Unknown Conditions", "🌤️"];
}

function locationName(location) {
    return [...new Set([
        location.name,
        location.admin1,
        location.country
    ].filter(Boolean))].join(", ");
}

async function fetchJSON(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Weather service unavailable.");
    }

    return response.json();
}

function showMessage(message, error = false) {
    get("message").textContent = message;
    get("message").style.color =
        error ? "#f87171" : "#94a3b8";
}

async function searchCity(city) {
    const id = ++requestId;

    showMessage("Finding location...");
    get("location-results").hidden = true;

    try {
        const params = new URLSearchParams({
            name: city,
            count: 5,
            language: "en",
            format: "json"
        });

        const data = await fetchJSON(
            "https://geocoding-api.open-meteo.com/v1/search?"
            + params.toString()
        );

        if (id !== requestId) return;

        locations = data.results || [];

        if (!locations.length) {
            showMessage("City not found. Try another name.", true);
            return;
        }

        const select = get("location-results");

        select.replaceChildren();

        locations.forEach((location, index) => {
            const option = document.createElement("option");

            option.value = index;
            option.textContent = locationName(location);

            select.appendChild(option);
        });

        select.hidden = locations.length <= 1;

        await loadWeather(locations[0]);

    } catch (error) {
        if (id === requestId) {
            showMessage(error.message, true);
        }
    }
}

async function loadWeather(location) {
    const id = ++requestId;

    showMessage("Loading live weather...");

    try {
        const params = new URLSearchParams({
            latitude: location.latitude,
            longitude: location.longitude,
            current: [
                "temperature_2m",
                "relative_humidity_2m",
                "apparent_temperature",
                "weather_code",
                "wind_speed_10m"
            ].join(","),
            daily: [
                "weather_code",
                "temperature_2m_max",
                "temperature_2m_min",
                "precipitation_probability_max"
            ].join(","),
            timezone: "auto",
            forecast_days: 7
        });

        const data = await fetchJSON(
            "https://api.open-meteo.com/v1/forecast?"
            + params.toString()
        );

        if (id !== requestId) return;

        const current = data.current;
        const daily = data.daily;

        const [condition, icon] =
            weatherInfo(current.weather_code);

        get("city-name").textContent =
            locationName(location);

        get("temperature").textContent =
            Math.round(current.temperature_2m);

        get("feels-like").textContent =
            Math.round(current.apparent_temperature);

        get("condition").textContent = condition;

        get("weather-icon").textContent = icon;

        get("humidity").textContent =
            current.relative_humidity_2m + "%";

        get("wind").textContent =
            current.wind_speed_10m + " km/h";

        const rain = daily.precipitation_probability_max[0];

        get("rain").textContent =
            rain == null ? "Unavailable" : rain + "%";

        get("high-low").textContent =
            Math.round(daily.temperature_2m_max[0]) + "° / " +
            Math.round(daily.temperature_2m_min[0]) + "°C";

        get("current-date").textContent =
            formatDate(daily.time[0]);

        get("updated").textContent =
            current.time.replace("T", " ") +
            " (" + data.timezone + ")";

        renderForecast(daily);

        showMessage("Weather data loaded successfully.");

    } catch (error) {
        if (id === requestId) {
            showMessage(
                "Unable to load weather. Check your internet connection.",
                true
            );
        }
    }
}

function formatDate(date) {
    return new Date(date + "T12:00:00").toLocaleDateString(
        "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "short"
        }
    );
}

function renderForecast(daily) {
    const container = get("forecast");

    container.replaceChildren();

    daily.time.forEach((date, index) => {
        const [condition, icon] =
            weatherInfo(daily.weather_code[index]);

        const card = document.createElement("article");

        card.className = "forecast-card";

        const heading = document.createElement("strong");

        heading.textContent =
            index === 0 ? "Today" : formatDate(date);

        const weatherIcon = document.createElement("div");

        weatherIcon.className = "forecast-icon";
        weatherIcon.textContent = icon;

        const description = document.createElement("p");

        description.textContent = condition;

        const temperatures = document.createElement("div");

        temperatures.className = "forecast-temp";

        const high = document.createElement("strong");

        high.className = "maximum";
        high.textContent =
            Math.round(daily.temperature_2m_max[index]) + "°";

        const low = document.createElement("span");

        low.className = "minimum";
        low.textContent =
            Math.round(daily.temperature_2m_min[index]) + "°";

        temperatures.append(high, low);

        card.append(
            heading,
            weatherIcon,
            description,
            temperatures
        );

        container.appendChild(card);
    });
}

get("search-form").addEventListener("submit", event => {
    event.preventDefault();

    const city = get("city-input").value.trim();

    if (city) {
        searchCity(city);
    }
});

get("location-results").addEventListener("change", event => {
    const location = locations[Number(event.target.value)];

    if (location) {
        loadWeather(location);
    }
});

searchCity("Coimbatore");
