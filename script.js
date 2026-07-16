const apiKey = "af751cd28afa63d807cc24fa54ba02c0";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric";

const searchBtn = document.querySelector(".search button");

const checkWeather = async () => {

    let input = document.querySelector(".search input");
    let tempVal = document.querySelector(".temp");
    let city = document.querySelector(".city");
    let humidity = document.querySelector(".humidity");
    let wind = document.querySelector(".wind");
    let weatherIcon = document.querySelector(".weather-icon");


    let inputVal = input.value;
    let response = await fetch(apiUrl + `&appid=${apiKey}&q=${inputVal}`);
    
    if(response.status == 404){
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }
    
    let data = await response.json();
    
    tempVal.innerText = Math.round(data.main.temp) + "°C";
    city.innerText = data.name;
    humidity.innerText = data.main.humidity + "%";
    wind.innerText = data.wind.speed + " km/h";
    

    if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "images/clouds.png";
    }
    else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "images/clear.png";
    }
    else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "images/rain.png";
    }
    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "images/drizzle.png";
    }
    else if(data.weather[0].main == "Mist"){
        weatherIcon.src = "images/mist.png";
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";

};

searchBtn.addEventListener("click", () => {
    checkWeather();
});