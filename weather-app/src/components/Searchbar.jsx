import './Searchbar.css';
import { useState } from 'react';

function Searchbar({ city, setCity }) {
  const [input, setInput] = useState(() => (city != null ? String(city) : ''));

  function handleSearch() {
    const trimmed = input.trim();
    if (trimmed) setCity(trimmed);
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') handleSearch();
  }

  function handleChange(event) {
    setInput(event.target.value);
  }

  return (
    <div className="searchbar">
      <span className="searchbar__icon" aria-hidden>🔍</span>
      <input
        type="text"
        placeholder="Search for a city"
        value={input}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

export default Searchbar;
