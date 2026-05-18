// const API_KEY = "dfa66e18ff054036bbd155911250711"; // <-- Yaha apni sahi API key daalo

// async function updateWeather() {
//   let city = document.getElementById("city").value;

//   if (city.trim() === "") {
//     alert("Please enter a city name");
//     return;
//   }

//   let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
//   let response = await fetch(url);
//   let data = await response.json();

//   if (data.code == "404") {
//     document.getElementById("result").innerHTML = `<p style="color:red;">City Not Found 😢</p>`;
//     return;
//   }

//   document.getElementById("result").innerHTML = `
//     <h3>${data.name}, ${data.sys.country}</h3>
//     <p>🌡 Temperature: ${data.main.temp}°C</p>
//     <p>💧 Humidity: ${data.main.humidity}%</p>
//     <p>🌬 Wind: ${data.wind.speed} m/s</p>
//     <p>⛅ Condition: ${data.weather[0].description}</p>
//   `;

//   let weather = data.weather[0].main.toLowerCase();

//   if (weather.includes("clear")) {
//     document.body.style.backgroundImage = "url('sunny.jpg')";
//   } 
//   else if (weather.includes("cloud")) {
//     document.body.style.backgroundImage = "url('cloudy.jpg')";
//   } 
//   else if (weather.includes("rain")) {
//     document.body.style.backgroundImage = "url('rainy.jpg')";
//   } 
//   else if (weather.includes("mist") || weather.includes("fog") || weather.includes("haze")) {
//     document.body.style.backgroundImage = "url('fog.jpg')";
//   } 
//   else {
//     document.body.style.backgroundImage = "url('cloudy.jpg')";
//   }

//   document.body.style.backgroundSize = "cover";
//   document.body.style.backgroundPosition = "center";
// }
// Your API key from WeatherAPI.com (which you provided)
const API_KEY = "dfa66e18ff054036bbd155911250711"; 

async function updateWeather() {
  let city = document.getElementById("city").value;
  let resultDiv = document.getElementById("result");

  if (city.trim() === "") {
    alert("Please enter a city name");
    return;
  }

  // This is the correct API URL for WeatherAPI.com
  let url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`;

  try {
    let response = await fetch(url);
    let data = await response.json();

    // Correct error handling: check if the response was NOT successful
    if (!response.ok) {
      // Use the error message provided by the API
      resultDiv.innerHTML = `<p style="color:red;">Error: ${data.error.message} 😢</p>`;
      return;
    }

    // Updated to use the data structure from WeatherAPI.com
    resultDiv.innerHTML = `
      <h3>${data.location.name}, ${data.location.country}</h3>
      <p>🌡 Temperature: ${data.current.temp_c}°C</p>
      <p>💧 Humidity: ${data.current.humidity}%</p>
      <p>🌬 Wind: ${data.current.wind_kph} kph</p> 
      <p>⛅ Condition: ${data.current.condition.text}</p>
    `;

    // This logic remains the same, but gets data from the new object path
    let weather = data.current.condition.text.toLowerCase();

    if (weather.includes("clear") || weather.includes("sunny")) {
      document.body.style.backgroundImage = "url('sunny.jpg')";
    } 
    else if (weather.includes("cloud") || weather.includes("overcast")) {
      document.body.style.backgroundImage = "url('cloudy.jpg')";
    } 
    else if (weather.includes("rain")) {
      document.body.style.backgroundImage = "url('rainy.jpg')";
    } 
    else if (weather.includes("mist") || weather.includes("fog") || weather.includes("haze")) {
      document.body.style.backgroundImage = "url('fog.jpg')";
    } 
    else {
      // A sensible default
      document.body.style.backgroundImage = "url('cloudy.jpg')";
    }

    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";

  } catch (error) {
    // This catches network errors (e.g., no internet)
    console.error("Fetch error:", error);
    resultDiv.innerHTML = `<p style="color:red;">Could not fetch weather. Check connection. 😢</p>`;
  }
}