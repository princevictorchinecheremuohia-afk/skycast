const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const weatherIcon =  document.getElementById("weatherIcon");
const message = document.getElementById("message");

function showMessage(text, type="error"){
    message.textContent = text;
    message.className = "";
    message.classList.add(`message-${type.toLowerCase()}`);
    message.style.display = "block";
}

// WEATHER API KEY
const apiKey = "628edb18f64841e582d225531250410";

// ADDING A CLICK EVENT FOR THE SEARCH BUTTON
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if(city === "") {
        showMessage("Please enter a city name!", "warning");
        cityName.textContent = "";
        temperature.textContent = "";
        description.textContent = "";
        weatherIcon.style.display = "none";
        return;
    }

    getWeather(city);
})

// FUNCTION TO FETCH WEATHER DATA
async function getWeather(city) {
    try {
        const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;


        const response = await fetch(url)

        if(!response.ok) {
            showMessage("City not found! Try another one.", "error")
            cityName.textContent = "";
            temperature.textContent = "";
            description.textContent = "";
            weatherIcon.style.display = "none";
            return;
        }

        const data = await response.json();
        message.textContent = "";

        const cityDisplay = data.location.name;
        const temp = data.current.temp_c;
        const desc = data.current.condition.text;
        const iconUrl = "https:" + data.current.condition.icon;

        cityName.textContent = cityDisplay;
        temperature.textContent = `Temperature: ${temp} °C`;
        description.textContent = `Condition: ${desc}`;
        weatherIcon.src = iconUrl;
        weatherIcon.style.display = "block";

        showMessage("Weather data loaded successfully!", "success");
        setTimeout(() => message.style.display = "none", 3000)
    } catch (error) {
        console.log("Error fetching weather:", error);
        showMessage("Something went wrong. Please try again later", "error")
    }
}