import React, { useState } from 'react';
import { Container, Alert } from 'react-bootstrap';
import axios from 'axios';
import WeatherComponent from './component/WeatherComponent';
import CityComponent from './component/CityComponent';

function App() {
  const [city, updateCity] = useState();
  const [weather, updateWeather] = useState();
  const [error, setError] = useState(null); // ✅ new state

  const APIKEY = '7b6aa04bf070e74d91e34c43151c3dcf';

  const fetchWeather = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKEY}`
      );
      updateWeather(response.data);
      setError(null); // ✅ clear error on success
    } catch (err) {
      setError('City not found. Please try again.');
      updateWeather(null); // clear previous weather
    }
  };

  return (
    <Container className='mt-5'>
      <h1 className='text-center'>Live Weather App</h1>
      {error && <Alert variant="danger">{error}</Alert>} {/* ✅ Alert if error */}
      {city && weather ? (
        <WeatherComponent weather={weather} city={city} />
      ) : (
        <CityComponent updateCity={updateCity} fetchWeather={fetchWeather} />
      )}
    </Container>
  );
}

export default App;
