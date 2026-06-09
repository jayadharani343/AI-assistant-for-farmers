import { useState, useEffect } from 'react';
import styles from '../styles/Weather.module.css';

const cropsByDistrict = {
  Thiruvananthapuram: ['Coconut', 'Tapioca', 'Banana', 'Pepper', 'Ginger', 'Vegetables'],
  Kochi:              ['Coconut', 'Banana', 'Pineapple', 'Pepper', 'Rice', 'Rubber'],
  Kozhikode:          ['Coconut', 'Ginger', 'Pepper', 'Cashew', 'Banana', 'Rice'],
  Thrissur:           ['Banana', 'Coconut', 'Rubber', 'Pepper', 'Jackfruit', 'Rice'],
  Palakkad:           ['Rice', 'Coconut', 'Mango', 'Groundnut', 'Sugarcane', 'Watermelon'],
  Kottayam:           ['Rubber', 'Coconut', 'Tapioca', 'Pepper', 'Banana', 'Rice'],
  Idukki:             ['Cardamom', 'Pepper', 'Ginger', 'Turmeric', 'Coffee', 'Tea'],
  Wayanad:            ['Coffee', 'Pepper', 'Ginger', 'Banana', 'Honey', 'Turmeric'],
};

const yieldData = {
  Coconut:    { yield: '80-100 nuts/tree/year', bestSeason: 'Year-round', tip: 'Irrigate during dry months for higher yield.' },
  Tapioca:    { yield: '25-30 tons/hectare', bestSeason: 'Monsoon', tip: 'Harvest at 8-10 months for best starch content.' },
  Banana:     { yield: '25-30 kg/plant', bestSeason: 'Year-round', tip: 'De-sucker regularly and apply potassium fertilizer.' },
  Pepper:     { yield: '2-3 kg/vine', bestSeason: 'Monsoon', tip: 'Train on Erythrina support trees for best yield.' },
  Ginger:     { yield: '15-20 tons/hectare', bestSeason: 'Monsoon', tip: 'Treat rhizomes with Mancozeb before planting.' },
  Rice:       { yield: '4-5 tons/hectare', bestSeason: 'Monsoon', tip: 'Keep fields flooded during tillering stage.' },
  Rubber:     { yield: '1500-2000 kg/hectare', bestSeason: 'Dry Season', tip: 'Tap early morning and avoid tapping in rain.' },
  Pineapple:  { yield: '50-60 tons/hectare', bestSeason: 'Winter', tip: 'Apply ethephon for uniform flowering.' },
  Cashew:     { yield: '8-10 kg/tree', bestSeason: 'Summer', tip: 'Prune after harvest to improve next season yield.' },
  Jackfruit:  { yield: '100-200 fruits/tree', bestSeason: 'Summer', tip: 'Apply organic manure twice a year.' },
  Mango:      { yield: '100-200 kg/tree', bestSeason: 'Summer', tip: 'Prune and spray micronutrients before flowering.' },
  Groundnut:  { yield: '1.5-2 tons/hectare', bestSeason: 'Summer', tip: 'Ensure well-drained sandy loam soil.' },
  Sugarcane:  { yield: '60-80 tons/hectare', bestSeason: 'Winter', tip: 'Ratoon crop gives 70% of plant crop yield.' },
  Watermelon: { yield: '25-30 tons/hectare', bestSeason: 'Summer', tip: 'Grow on river beds for best quality fruits.' },
  Cardamom:   { yield: '150-200 kg/hectare', bestSeason: 'Monsoon', tip: 'Harvest capsules just before full ripening.' },
  Turmeric:   { yield: '20-25 tons/hectare', bestSeason: 'Monsoon', tip: 'Harvest when lower leaves turn yellow and dry.' },
  Coffee:     { yield: '800-1000 kg/hectare', bestSeason: 'Winter', tip: 'Shade management is key for quality beans.' },
  Tea:        { yield: '2000-2500 kg/hectare', bestSeason: 'Monsoon', tip: 'Pluck two leaves and a bud for best quality.' },
  Honey:      { yield: '20-30 kg/hive/year', bestSeason: 'Summer', tip: 'Place hives near cardamom and rubber plantations.' },
  Vegetables: { yield: '10-15 tons/hectare', bestSeason: 'Winter', tip: 'Use drip irrigation and organic mulch.' },
};

function analyzeWeather(weather) {
  if (!weather) return [];
  const tips = [];
  const temp = weather.temperature;
  const humidity = weather.humidity;
  const condition = weather.condition?.toLowerCase() || '';

  if (condition.includes('rain') || condition.includes('drizzle')) {
    tips.push({ icon: '🌧️', type: 'warning', text: 'Rain detected — avoid spraying pesticides or fertilizers today.' });
    tips.push({ icon: '✅', type: 'good', text: 'Good time for transplanting seedlings and soil preparation.' });
  }
  if (condition.includes('clear') || condition.includes('sunny')) {
    tips.push({ icon: '☀️', type: 'good', text: 'Clear sky — ideal day for harvesting and drying spices.' });
    tips.push({ icon: '💧', type: 'warning', text: 'High evaporation expected — irrigate crops in the evening.' });
  }
  if (condition.includes('cloud')) {
    tips.push({ icon: '⛅', type: 'info', text: 'Cloudy conditions — good for foliar spray application.' });
  }
  if (temp > 35) {
    tips.push({ icon: '🌡️', type: 'warning', text: `Very hot (${temp}°C) — protect young seedlings from heat stress.` });
  } else if (temp >= 28 && temp <= 34) {
    tips.push({ icon: '🌡️', type: 'good', text: `Temperature (${temp}°C) is ideal for most Kerala crops.` });
  } else if (temp < 20) {
    tips.push({ icon: '❄️', type: 'info', text: `Cool temperature (${temp}°C) — good for cardamom and tea growth.` });
  }
  if (humidity > 80) {
    tips.push({ icon: '💦', type: 'warning', text: `High humidity (${humidity}%) — watch for fungal diseases like Phytophthora.` });
  } else if (humidity < 50) {
    tips.push({ icon: '🏜️', type: 'warning', text: `Low humidity (${humidity}%) — increase irrigation frequency.` });
  }
  if (weather.windSpeed > 30) {
    tips.push({ icon: '💨', type: 'warning', text: `Strong winds (${weather.windSpeed} km/h) — support banana and pepper plants.` });
  }
  return tips;
}

function getWeatherIcon(condition) {
  const c = condition?.toLowerCase() || '';
  if (c.includes('rain') || c.includes('drizzle')) return '🌧️';
  if (c.includes('thunder')) return '⛈️';
  if (c.includes('cloud')) return '⛅';
  if (c.includes('clear') || c.includes('sunny')) return '☀️';
  if (c.includes('mist') || c.includes('fog')) return '🌫️';
  return '🌤️';
}

export default function Weather() {
  const [weather, setWeather] = useState(null);
  const [location, setLocation] = useState('Thiruvananthapuram');
  const [error, setError] = useState(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState(null);

  useEffect(() => { fetchWeather(); }, [location]);

  const fetchWeather = async () => {
    setError(null);
    setSelectedCrop(null);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/weather?location=${location}`);
      const data = await res.json();
      if (data.error) setError(data.error);
      else setWeather(data);
    } catch {
      setError('Could not reach weather service.');
    }
  };

  const handleGPS = () => {
    if (!navigator.geolocation) { setError('Geolocation not supported.'); return; }
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/weather/coords?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`);
          const data = await res.json();
          if (data.error) setError(data.error);
          else { setWeather(data); setLocation(data.location); }
        } catch { setError('Could not fetch weather for your location.'); }
        setGpsLoading(false);
      },
      () => { setError('Location access denied.'); setGpsLoading(false); }
    );
  };

  const analysis = analyzeWeather(weather);
  const detectedDistrict = Object.keys(cropsByDistrict).find(d =>
    location?.toLowerCase().includes(d.toLowerCase()) ||
    d.toLowerCase().includes(location?.toLowerCase())
  ) || 'Thiruvananthapuram';
  const crops = cropsByDistrict[detectedDistrict];

  return (
    <section className={styles.weather}>
      <h2>🌤️ Real-Time Weather & Crop Advisor</h2>

      <div className={styles.controls}>
        <select value={location} onChange={(e) => setLocation(e.target.value)} className={styles.select}>
          {Object.keys(cropsByDistrict).map(loc => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
        <button className={styles.gpsBtn} onClick={handleGPS} disabled={gpsLoading}>
          {gpsLoading ? '...' : '📡 Use My Location'}
        </button>
      </div>

      {error && <p className={styles.error}>{error}</p>}

      {weather && (
        <>
          {/* Weather Card */}
          <div className={styles.weatherCard}>
            <div className={styles.weatherMain}>
              <span className={styles.weatherIcon}>{getWeatherIcon(weather.condition)}</span>
              <div>
                <h3>📍 {weather.location}</h3>
                <p className={styles.temp}>{weather.temperature}°C</p>
                <p className={styles.condition}>{weather.condition}</p>
              </div>
            </div>
            <div className={styles.weatherStats}>
              <div className={styles.stat}><span>💧</span><span>Humidity</span><strong>{weather.humidity}%</strong></div>
              <div className={styles.stat}><span>💨</span><span>Wind</span><strong>{weather.windSpeed} km/h</strong></div>
              <div className={styles.stat}><span>🌧️</span><span>Rainfall</span><strong>{weather.rainfall}</strong></div>
            </div>
          </div>

          {/* Weather Analysis */}
          {analysis.length > 0 && (
            <div className={styles.analysisSection}>
              <h3>🔍 Weather Analysis & Farming Tips</h3>
              <div className={styles.analysisList}>
                {analysis.map((tip, i) => (
                  <div key={i} className={`${styles.analysisTip} ${styles[tip.type]}`}>
                    <span>{tip.icon}</span>
                    <p>{tip.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Crops in This Area */}
          <div className={styles.cropsSection}>
            <h3>🌾 Crops Grown in {detectedDistrict} — Select to See Yield</h3>
            <div className={styles.cropTags}>
              {crops.map((crop, i) => (
                <button
                  key={i}
                  className={`${styles.cropTag} ${selectedCrop === crop ? styles.cropTagActive : ''}`}
                  onClick={() => setSelectedCrop(selectedCrop === crop ? null : crop)}
                >
                  {crop}
                </button>
              ))}
            </div>

            {selectedCrop && yieldData[selectedCrop] && (
              <div className={styles.yieldCard}>
                <h4>📊 {selectedCrop} — Yield Information</h4>
                <div className={styles.yieldStats}>
                  <div className={styles.yieldStat}>
                    <span>🌱 Expected Yield</span>
                    <strong>{yieldData[selectedCrop].yield}</strong>
                  </div>
                  <div className={styles.yieldStat}>
                    <span>📅 Best Season</span>
                    <strong>{yieldData[selectedCrop].bestSeason}</strong>
                  </div>
                </div>
                <p className={styles.yieldTip}>💡 {yieldData[selectedCrop].tip}</p>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}
