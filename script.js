const apiKey = "ac095154a3351c5efedecc7981c907b0";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric";
const searchButton = document.querySelector(".search-button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather() {
    var cityName = document.getElementById("cityName").value;

    const response = await fetch(apiUrl + `&q=${cityName}` + `&appid=${apiKey}`,
    );
    var data = await response.json();
    
    console.log(data);

    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    if (data.weather[0].main == "Clouds") {
        weatherIcon.src = "images/cloud.png";
    } else if (data.weather[0].main == "Clear") {
        weatherIcon.src = "images/clear.png";
    } else if (data.weather[0].main == "Rain") {
        weatherIcon.src = "images/rain.png";
    } else if (data.weather[0].main == "Drizzle") {
        weatherIcon.src = "images/sunny-with-rain.png";
    } else if (data.weather[0].main == "Haze") {
        weatherIcon.src = "images/mist.png";
    } else if (data.weather[0].main == "Snow") {
        weatherIcon.src = "images/snow.png";
    }

}

searchButton.addEventListener("click", ()=>{
    checkWeather();
});