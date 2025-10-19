import axios from 'axios'
import { useState, useEffect } from 'react'

const SingleCountryRender = ({ country }) => {
  const [weather, setWeather] = useState({})
  const API_KEY = import.meta.env.VITE_API_KEY;

  useEffect(() => {
    if (!country.capital || !API_KEY) return;

    axios
      .get(`https://api.openweathermap.org/data/2.5/weather?q=${country.capital[0]}&appid=${API_KEY}`)
      .then(res => setWeather(res.data))
      .catch(err => console.log(err));
  }, [country, API_KEY]);

  return (
    <div className="country-card">
      <h1>{country.name.common}</h1>
      <p>Capital: {country.capital[0]}</p>
      <p>Area: {country.area}</p>
      <ul>
        {Object.keys(country.languages).map((l, index) => (
          <li key={index}>{country.languages[l]}</li>
        ))}
      </ul>
      <img src={country.flags.png} alt="flag" />

      <h2>Weather in {country.capital[0]}</h2>
      {weather.main && (
        <>
          <p>Temperature: {(weather.main.temp - 273.15).toFixed(1)} °C</p>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />
          <p>Wind: {weather.wind.speed} m/s</p>
        </>
      )}
    </div>
  )
}

export default SingleCountryRender
