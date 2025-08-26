// Tab Switching 

const userTab = document.querySelector("[data-userWeather]");
const searchTab = document.querySelector("[data-searchWeather]");
const userContainer = document.querySelector(".weather-container");

const grandAccessContainer = document.querySelector(".grant-location-container");
const searchForm = document.querySelector("[data-searchForm]");
const loadingScreen = document.querySelector(".loading-container");
const userInfoContainer = document.querySelector(".user-info-container");

// Initial Needs

let currentTab = userTab;
const API_KEY = "168771779c71f3d64106d8a88376808a";
currentTab.classList.add("current-tab");

getfromSessionStorage();


function switchTab(clickedTab) {
    if(clickedTab != currentTab) {
        currentTab.classList.remove("current-tab");
        currentTab = clickedTab;
        currentTab.classList.add("current-tab");

        // When we not on a Search Tab and want to visible it 

        if(!searchForm.classList.contains("active")) {
            userInfoContainer.classList.remove("active");
            grandAccessContainer.classList.remove("active");
            searchForm.classList.add("active");
        }

        // when we on Search Tab and want to Visible Your Weather Tab

        else{
            searchForm.classList.remove("active");
            userInfoContainer.classList.remove("active");

            // When we are on Your Weather Tab , So we should have to display weather, So let's check local Storage First for Cordinates 
            // If we have that so saved them there.

            getfromSessionStorage();
        }
    }
}

userTab.addEventListener("click", () => {

    // Pass Clicked Tab as Input Parameter

    switchTab(userTab);
});

searchTab.addEventListener("click", () => {

    // Pass Clicked Tab as Input Parameter

    switchTab(searchTab);
});

// Check if Cordinates are already present in Session Storage

function getfromSessionStorage() {
    const localCoordinates = sessionStorage.getItem("user-coordinates");

    // If we don't have loacl coordinates

    if(!localCoordinates) {
        grandAccessContainer.classList.add("active");
    }

    // But if we have local cordinates

    else{
        const coordinates = JSON.parse(localCoordinates);
        fetchUserWeatherInfo(coordinates);
    }
}

async function fetchUserWeatherInfo(coordinates) {
    const {lat, lon} = coordinates;

    // Make Grand Access Container Invisible

    grandAccessContainer.classList.remove("active");

    // Make Loader Visible 

    loadingScreen.classList.add("active");

    // API Calling

    try{
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);

        const data =await response.json();

        // After Fetching API remove the Loader

        loadingScreen.classList.remove("active");

        // And show the User Info Container

        userInfoContainer.classList.add("active");

        // Putting the data values in UI
        
        renderWeatherInfo(data);

    }

    catch(err) {
        loadingScreen.classList.remove("active");
        // Homework
    }
}


function renderWeatherInfo(weatherInfo) {

    // Firstly, We have to fetch the elements 

    const cityName = document.querySelector("[data-cityName]");
    const countryIcon = document.querySelector("[data-countryIcon]");
    const desc = document.querySelector("[data-weatherDesc]");
    const weatherIcon = document.querySelector("[data-weatherIcon]");
    const temp = document.querySelector("[data-temp]");
    const windspeed = document.querySelector("[data-windspeed]");
    const humidity = document.querySelector("[data-humidity]");
    const cloudiness = document.querySelector("[data-cloudiness]");


    // Fetch values from WeatherInfo objects and put it in UI Elements

    cityName.innerText = weatherInfo?.name;
    countryIcon.src = `https://flagcdn.com/144x108/${weatherInfo?.sys?.country.toLowerCase()}.png`;
    desc.innerText = weatherInfo?.weather?.[0].description;
    weatherIcon.src = `http://openweathermap.org/img/w/${weatherInfo?.weather?.[0]?.icon}.png`;
    temp.innerText = `${weatherInfo?.main?.temp.toFixed(2)} °C`;
    windspeed.innerText = `${weatherInfo?.wind?.speed.toFixed(2)} m/s`;
    humidity.innerText = `${weatherInfo?.main?.humidity.toFixed(2)} %`;
    cloudiness.innerText = `${weatherInfo?.clouds?.all.toFixed(2)} %`;

}

// Apply Event Listener on Grant access button

function getLocation() {
    if(navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition);
    }
    else{
        // Homework - show an alert for no geolocation
    }
}

function showPosition(position) {
    const userCoordinates = {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
    }

    sessionStorage.setItem("user-coordinates", JSON.stringify(userCoordinates));
    fetchUserWeatherInfo(userCoordinates);
}

const grandAccessButton = document.querySelector("[data-grantAccess]");
grandAccessButton.addEventListener("click", getLocation);


// Search for weather

const searchInput = document.querySelector("[data-searchInput]");

searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let cityName = searchInput.value;

    if(cityName === "") {
        return;
    }
    else{
        fetchSearchWeatherInfo(cityName);
    }
})

async function fetchSearchWeatherInfo(city) {
    loadingScreen.classList.add("active");
    userInfoContainer.classList.remove("active");
    grandAccessContainer.classList.remove("active");

    try{
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);

        const data = await response.json();
        loadingScreen.classList.remove("active");
        userInfoContainer.classList.add("active");
        renderWeatherInfo(data);
    }
    catch (err) {
        // Homework
    }
}