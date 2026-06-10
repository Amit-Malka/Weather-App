export function convertTemp(celsius, unit) {
  return unit === 'C' ? Math.round(celsius) : Math.round((celsius * 9) / 5 + 32);
}
