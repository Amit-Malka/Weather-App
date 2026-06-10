import './CurrentWeather.css';
import { conditionEmoji } from '../utils/weather';
import { convertTemp } from '../utils/temperature';

function CurrentWeather({ currentWeather, todayForecast, unit, onToggleUnit }) {
  if (!currentWeather?.location) {
    const message = currentWeather?.error?.message ?? 'Weather data unavailable.';
    return (
      <div className="cw-hero">
        <p className="cw-error" role="status">{message}</p>
      </div>
    );
  }

  const { location, current } = currentWeather;
  const condition = current.condition.text;
  const todayHigh = todayForecast ? convertTemp(todayForecast.day.maxtemp_c, unit) : null;
  const todayLow = todayForecast ? convertTemp(todayForecast.day.mintemp_c, unit) : null;

  const details = [
    { label: 'Feels Like', value: `${convertTemp(current.feelslike_c, unit)}°` },
    { label: 'Humidity',   value: `${current.humidity}%` },
    { label: 'Wind',       value: `${current.wind_kph} km/h` },
    { label: 'UV Index',   value: String(current.uv) },
    { label: 'Pressure',   value: `${current.pressure_mb} mb` },
    { label: 'Visibility', value: `${current.vis_km} km` },
  ];

  return (
    <div className="cw-wrapper">
      <div className="cw-hero">
        <p className="cw-city">{location.name}</p>
        <p className="cw-temp">{convertTemp(current.temp_c, unit)}°</p>
        <p className="cw-condition">
          {conditionEmoji(condition)} {condition}
        </p>
        {todayHigh !== null && (
          <p className="cw-hl">H:{todayHigh}° L:{todayLow}°</p>
        )}
        <button className="cw-unit-toggle" onClick={onToggleUnit}>
          °C / °F
        </button>
      </div>

      <div className="cw-details">
        {details.map((d) => (
          <div className="cw-detail-card" key={d.label}>
            <span className="cw-detail-label">{d.label}</span>
            <span className="cw-detail-value">{d.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CurrentWeather;
