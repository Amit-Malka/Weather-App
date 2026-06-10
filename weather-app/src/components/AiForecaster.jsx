import { useState, useRef, useEffect } from 'react';
import './AiForecaster.css';

const SUGGESTED_QUESTIONS = [
  'What should I wear today?',
  'Should I take an umbrella?',
  'Is it a good day for outdoor activities?',
  'How does the week look weather-wise?',
];

function buildWeatherContext(currentWeather, forecast) {
  const location = currentWeather?.location;
  const current = currentWeather?.current;
  const forecastdays = forecast?.forecast?.forecastday ?? [];

  return {
    location: location ? `${location.name}, ${location.country}` : 'Unknown',
    current: current
      ? {
          condition: current.condition.text,
          tempC: current.temp_c,
          feelsLikeC: current.feelslike_c,
          humidity: current.humidity,
          windKph: current.wind_kph,
          uvIndex: current.uv,
          visibilityKm: current.vis_km,
        }
      : null,
    forecast: forecastdays.map((d, i) => ({
      day: i === 0 ? 'Today' : new Date(`${d.date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long' }),
      condition: d.day.condition?.text ?? '',
      highC: d.day.maxtemp_c,
      lowC: d.day.mintemp_c,
      chanceOfRain: d.day.daily_chance_of_rain,
    })),
  };
}

function Message({ role, content }) {
  return (
    <div className={`aif-message aif-message--${role}`}>
      <span className="aif-message__avatar">{role === 'user' ? '🧑' : '🤖'}</span>
      <p className="aif-message__text">{content}</p>
    </div>
  );
}

function AiForecaster({ currentWeather, forecast }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  async function sendMessage(text) {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMessage = { role: 'user', content: trimmed };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/ai-forecaster/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages,
          weatherContext: buildWeatherContext(currentWeather, forecast),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? 'Unexpected error');
      }

      setMessages((prev) => [...prev, { role: 'model', content: data.reply }]);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  return (
    <div className="aif-container">
      <button
        className={`aif-toggle ${isOpen ? 'aif-toggle--open' : ''}`}
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
      >
        <span className="aif-toggle__icon">🤖</span>
        <span className="aif-toggle__label">AI Forecaster</span>
        <span className="aif-toggle__chevron">{isOpen ? '▲' : '▼'}</span>
      </button>

      {isOpen && (
        <div className="aif-panel">
          {messages.length === 0 && (
            <div className="aif-welcome">
              <p className="aif-welcome__text">Ask me anything about today's weather!</p>
              <div className="aif-chips">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button key={q} className="aif-chip" onClick={() => sendMessage(q)}>
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.length > 0 && (
            <div className="aif-messages">
              {messages.map((m, i) => (
                <Message key={i} role={m.role} content={m.content} />
              ))}
              {isLoading && (
                <div className="aif-message aif-message--model">
                  <span className="aif-message__avatar">🤖</span>
                  <p className="aif-typing">
                    <span /><span /><span />
                  </p>
                </div>
              )}
              {error && <p className="aif-error" role="alert">{error}</p>}
              <div ref={bottomRef} />
            </div>
          )}

          <div className="aif-input-row">
            <input
              className="aif-input"
              type="text"
              placeholder="Ask about the weather…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
            />
            <button
              className="aif-send"
              onClick={() => sendMessage(input)}
              disabled={isLoading || !input.trim()}
              aria-label="Send"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AiForecaster;
