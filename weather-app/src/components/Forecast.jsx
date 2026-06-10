import './Forecast.css';
import { conditionEmoji } from '../utils/weather';
import { convertTemp } from '../utils/temperature';

function Forecast({ forecast, unit = 'C' }) {
  const forecastday = forecast?.forecast?.forecastday;
  if (!forecastday?.length) {
    const message = forecast?.error?.message ?? 'Forecast unavailable.';
    return (
      <div className="forecast-card">
        <p className="forecast-section-label">5-DAY FORECAST</p>
        <p className="forecast-empty" role="status">{message}</p>
      </div>
    );
  }

  const rows = forecastday.map((d, i) => ({
    date: d.date,
    dayName: i === 0
      ? 'Today'
      : new Date(`${d.date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short' }),
    emoji: conditionEmoji(d.day.condition?.text),
    condition: d.day.condition?.text ?? '',
    high: convertTemp(d.day.maxtemp_c, unit),
    low: convertTemp(d.day.mintemp_c, unit),
    highRaw: d.day.maxtemp_c,
    lowRaw: d.day.mintemp_c,
  }));

  const allLow = Math.min(...rows.map((r) => r.lowRaw));
  const allHigh = Math.max(...rows.map((r) => r.highRaw));
  const range = allHigh - allLow || 1;

  return (
    <div className="forecast-card">
      <p className="forecast-section-label">📅 5-DAY FORECAST</p>
      <div className="forecast-rows">
        {rows.map((row) => {
          const barLeft = ((row.lowRaw - allLow) / range) * 100;
          const barWidth = ((row.highRaw - row.lowRaw) / range) * 100;
          return (
            <div className="forecast-row" key={row.date}>
              <span className="forecast-day">{row.dayName}</span>
              <span className="forecast-emoji">{row.emoji}</span>
              <span className="forecast-low">{row.low}°</span>
              <div className="forecast-bar-track">
                <div
                  className="forecast-bar-fill"
                  style={{ left: `${barLeft}%`, width: `${Math.max(barWidth, 8)}%` }}
                />
              </div>
              <span className="forecast-high">{row.high}°</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Forecast;
