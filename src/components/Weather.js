import { useState } from "react";
import axios from "axios";
import "./Weather.css";

function Weather() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "91c9a480a07d89062c391fefc41fdded";

  const getWeather = async () => {

    if(city===""){
      setError("Please enter a city name");
      return;
    }

    try{

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

      const response = await axios.get(url);

      setWeather(response.data);
      setError("");

    }

    catch{

      setWeather(null);
      setError("City not found");

    }

  };

  return (

    <div className="container">

      <h1>Weather Report</h1>

      <div className="search">

        <input
          type="text"
          placeholder="Enter City"
          value={city}
          onChange={(e)=>setCity(e.target.value)}
        />

        <button onClick={getWeather}>
          Search
        </button>

      </div>

      {error && <p className="error">{error}</p>}

      {weather && (

        <div className="card">

          <h2>{weather.name}</h2>

          <h3>{weather.main.temp} °C</h3>

          <p>{weather.weather[0].main}</p>

          <p>Humidity : {weather.main.humidity}%</p>

          <p>Wind : {weather.wind.speed} m/s</p>

        </div>

      )}

    </div>

  );

}

export default Weather;