const apikey = "f5acb8347de85efe4276c6f348e828aa";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search-bar input");
const searchBtn = document.querySelector(".btn");
const icon = document.querySelector(".climate");

async function checkWeather(city) {
    const response = await fetch(apiurl + city + `&appid=${apikey}`);
    let data = await response.json();
    console.log(data);

    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".hum").innerHTML = data.main.humidity + "%";
    document.querySelector(".speed").innerHTML = data.wind.speed + "km/hr";

    if(data.weather[0].main === "Mist"){
        icon.src = "images/mist.png" 
    }else if(data.weather[0].main === "Clear"){
        icon.src = "images/sun.png" 
    }else if(data.weather[0].main === "Drizzle"){
        icon.src = "images/drizzle.png" 
    }else if(data.weather[0].main === "Snow"){
        icon.src = "images/snow.png" 
    }else if(data.weather[0].main === "Thunderstorm"){
        icon.src = "images/thunder.png" 
    }else if(data.weather[0].main === "Rain"){
        icon.src = "images/rain.png" 
    }else if(data.weather[0].main === "Clouds"){
        icon.src = "images/clouds.png" 
    };
};

searchBtn.addEventListener("click", () =>{
    checkWeather(searchBox.value);
    searchBox.value = "";
});

