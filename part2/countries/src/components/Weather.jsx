import { useState, useEffect } from 'react'
import axios from 'axios'

const apiKey = import.meta.env.VITE_SOME_KEY

const Weather = ({ capital }) => {
  const [weather, setWeather] = useState(null)

  useEffect(() => {
    if (!apiKey) {
      return
    }

    axios
      .get('https://api.openweathermap.org/data/2.5/weather', {
        params: { q: capital, appid: apiKey, units: 'metric' }
      })
      .then(response => setWeather(response.data))
      .catch(() => setWeather(null))
  }, [capital])

  if (!apiKey) {
    return <p>Defina VITE_SOME_KEY no arquivo .env para ver o clima.</p>
  }

  if (weather === null) {
    return null
  }

  return (
    <div>
      <h3>Weather in {capital}</h3>
      <div>temperature {weather.main.temp} Celsius</div>
      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt={weather.weather[0].description}
      />
      <div>wind {weather.wind.speed} m/s</div>
    </div>
  )
}

export default Weather
