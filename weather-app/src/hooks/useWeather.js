import { useReducer, useEffect } from 'react';
import { fetchCurrentWeather, fetchForecast } from '../services/weatherApi';

const initialState = {
  currentWeather: null,
  forecast: null,
  isLoading: true,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, isLoading: true, error: null };
    case 'FETCH_SUCCESS':
      return { currentWeather: action.current, forecast: action.forecast, isLoading: false, error: null };
    case 'FETCH_ERROR':
      return { ...state, isLoading: false, error: action.error };
    default:
      return state;
  }
}

export function useWeather(city) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    dispatch({ type: 'FETCH_START' });

    Promise.all([fetchCurrentWeather(city), fetchForecast(city)])
      .then(([current, forecast]) => {
        dispatch({ type: 'FETCH_SUCCESS', current, forecast });
      })
      .catch((err) => {
        dispatch({ type: 'FETCH_ERROR', error: err.message });
      });
  }, [city]);

  return state;
}
