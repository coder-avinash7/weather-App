// Select necessary elements from the DOM
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

// --- IMPORTANT: REPLACE WITH YOUR OpenWeatherMap API KEY ---
const apiKey = "33a137e6764290c244c434068fe95931"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

async function checkWeather(city) {
    // Fetch data from the API
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    // If the city is not found, show an error message
    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
        return; // Stop the function
    }

    // Parse the JSON response
    var data = await response.json();

    // Update the DOM with the fetched weather data
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    // Update the weather icon based on the weather condition
    const weatherCondition = data.weather[0].main;
    if (weatherCondition == "Clouds") {
        weatherIcon.src = "images/clouds.png";
    } else if (weatherCondition == "Clear") {
        weatherIcon.src = "images/clear.png";
    } else if (weatherCondition == "Rain") {
        weatherIcon.src = "images/rain.png";
    } else if (weatherCondition == "Drizzle") {
        weatherIcon.src = "images/drizzle.png";
    } else if (weatherCondition == "Mist") {
        weatherIcon.src = "images/mist.png";
    }

    // Display the weather info and hide the error message
    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
}

// Add an event listener to the search button
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

// Optional: Allow pressing "Enter" to search
searchBox.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
    }
});