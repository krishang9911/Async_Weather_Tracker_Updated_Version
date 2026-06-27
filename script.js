searchBtn = document.getElementById("search-btn");
searchBtn.addEventListener("click", () => {
    cityName = document.getElementById("city-input").value;
    getData(cityName);
})

clearHistoryBtn = document.getElementById("clear-history-btn");
clearHistoryBtn.addEventListener("click", () => {
    localStorage.removeItem("cities");
    renderHistory();
})

function getData(cityName){
    const apiKey = "0afefef4f516d7d696ce8434767777b5";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${apiKey}`
    fetch(url)
    .then((response) => response.json())
    .then((data) => {
        console.log(data);
        updateBackgroundTheme(data.main.temp, data.weather[0].main);
        showWeather(data);
        showMap(data.coord.lat, data.coord.lon);
    })
    .catch((error) => console.log(error))
}

function updateBackgroundTheme(temp, condition) {
    const body = document.body;
    body.className = ""; // Wipe previous modifiers

    if (condition.toLowerCase().includes("cloud") || condition.toLowerCase().includes("rain")) {
        body.classList.add("cloudy-theme");
    } else if (temp >= 35) {
        body.classList.add("warm-theme");
    } else {
        body.classList.add("cool-theme");
    }
}

function showWeather(data){
    infoCard = document.querySelector(".info")
    infoCard.innerHTML = `
    <h2 class="card-title">Weather Info</h2>
    <div class="weather-display-container">
        <div class="weather-field-row">
            <span class="weather-label">State/City</span>
            <span class="weather-value">${data.name}, ${data.sys.country}</span>
        </div>
        <div class="weather-field-row">
            <span class="weather-label">Temperature</span>
            <span class="weather-value">${data.main.temp} °C</span>
        </div>
        <div class="weather-field-row">
            <span class="weather-label">Feels Like</span>
            <span class="weather-value">${data.main.feels_like} °C</span>
        </div>
        <div class="weather-field-row">
            <span class="weather-label">Weather</span>
            <span class="weather-value">${data.weather[0].description}</span>
        </div>
        <div class="weather-field-row">
            <span class="weather-label">Humidity</span>
            <span class="weather-value">${data.main.humidity}%</span>
        </div>
        <div class="weather-field-row">
            <span class="weather-label">Wind Speed</span>
            <span class="weather-value">${data.wind.speed} m/s</span>
        </div>
    </div>
    <div style="display: flex; justify-content: center; width: 100%;">
        <button id="save-city">Save this city/state</button>
    </div>
    `
    saveCityBtn = document.getElementById("save-city");
    saveCityBtn.addEventListener("click", () => {
        addToHistory(data.name)
    })
}

function showMap(lat, lon){
    let offset = 0.04;
    let leftEdge = lon - offset;
    let rightEdge = lon + offset;
    let topEdge = lat + offset;
    let bottomEdge = lat - offset;
    const url = `https://www.openstreetmap.org/export/embed.html?bbox=${leftEdge},${bottomEdge},${rightEdge},${topEdge}&layer=mapnik&marker=${lat},${lon}`
    
    let mapCard = document.querySelector(".map");
    mapCard.innerHTML = `
    <h2 class="card-title">Location Map</h2>
    <div class="map-outer-frame">
        <iframe src="${url}" width="100%" height="100%"></iframe>
    </div>
    `
}

function addToHistory(cityName){
    let cities = JSON.parse(localStorage.getItem("cities")) || [];
    if(!cities.includes(cityName)){
        cities.push(cityName)
    }
    else{
        let index = cities.indexOf(cityName);
        cities.splice(index, 1);
        cities.unshift(cityName);
    }
    localStorage.setItem("cities", JSON.stringify(cities));
    renderHistory();
}

function removeFromHistory(cityName){
    let cities = JSON.parse(localStorage.getItem("cities"));
    let index = cities.indexOf(cityName);
    cities.splice(index, 1);
    localStorage.setItem("cities", JSON.stringify(cities));
    renderHistory();
}

function renderHistory(){
    historyList = document.getElementById("history-list");
    historyList.innerHTML = "";
    let cities = JSON.parse(localStorage.getItem("cities"));
    if(cities){
        cities.forEach((city) => {
            let cityDiv = document.createElement("div");
            cityDiv.innerHTML = `
            <button id="${city}SearchBtn">${city}</button>
            <button id="${city}RemoveBtn">X</button>
            `
            historyList.appendChild(cityDiv);
            
            citySearchBtn = document.getElementById(`${city}SearchBtn`);
            cityRemoveBtn = document.getElementById(`${city}RemoveBtn`);

            citySearchBtn.addEventListener("click", () => {
                getData(city);
            })

            cityRemoveBtn.addEventListener("click", () => {
                removeFromHistory(city);
            })
        })
    }
}

renderHistory();