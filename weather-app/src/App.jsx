import { useState } from 'react';
import './App.css';
import Searchbar from './components/Searchbar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import Loading from './components/Loading';
import AiForecaster from './components/AiForecaster';
import { useWeather } from './hooks/useWeather';

function App() {
  const [unit, setUnit] = useState('C');
  const [city, setCity] = useState('Tel Aviv');
  const { currentWeather, forecast, isLoading, error } = useWeather(city);

  function toggleUnit() {
    setUnit((u) => (u === 'C' ? 'F' : 'C'));
  }

  const todayForecast = forecast?.forecast?.forecastday?.[0] ?? null;

  return (
    <div className="app">
      <Searchbar city={city} setCity={setCity} />
      {error && (
        <p className="app-error" role="alert">
          {error}
        </p>
      )}
      {isLoading ? (
        <Loading />
      ) : (
        !error && (
          <>
            <CurrentWeather
              currentWeather={currentWeather}
              todayForecast={todayForecast}
              unit={unit}
              onToggleUnit={toggleUnit}
            />
            <Forecast forecast={forecast} unit={unit} />
            <AiForecaster currentWeather={currentWeather} forecast={forecast} unit={unit} />
          </>
        )
      )}
    </div>
  );
}

export default App;
