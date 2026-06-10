export function conditionEmoji(text = '') {
    const t = text.toLowerCase();
    if (t.includes('thunder') || t.includes('storm')) return '⛈️';
    if (t.includes('snow') || t.includes('blizzard') || t.includes('sleet')) return '❄️';
    if (t.includes('rain') || t.includes('drizzle') || t.includes('shower')) return '🌧️';
    if (t.includes('mist') || t.includes('fog') || t.includes('haze')) return '🌫️';
    if (t.includes('overcast')) return '☁️';
    if (t.includes('cloud')) return '🌥️';
    if (t.includes('partly') || t.includes('patchy')) return '⛅';
    if (t.includes('sunny') || t.includes('clear')) return '☀️';
    return '🌤️';
}
