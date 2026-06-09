import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import styles from '../styles/MarketPrices.module.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const marketData = {
  Thiruvananthapuram: {
    nearby: ['Chalai Market', 'Kazhakoottam Market', 'Nedumangad Market'],
    prices: [
      { crop: 'Coconut', icon: '🥥', price: 35, unit: 'per piece', trend: 'up', change: '+₹2' },
      { crop: 'Banana', icon: '🍌', price: 28, unit: 'per dozen', trend: 'up', change: '+₹3' },
      { crop: 'Tapioca', icon: '🌿', price: 22, unit: 'per kg', trend: 'down', change: '-₹1' },
      { crop: 'Pepper', icon: '🌶️', price: 620, unit: 'per kg', trend: 'up', change: '+₹20' },
      { crop: 'Ginger', icon: '🫚', price: 80, unit: 'per kg', trend: 'up', change: '+₹5' },
      { crop: 'Rice', icon: '🌾', price: 44, unit: 'per kg', trend: 'stable', change: '₹0' },
    ],
    bestMarkets: [
      { name: 'Chalai Market', distance: '2 km', specialty: 'Vegetables & Spices', tip: 'Best prices for pepper and ginger on weekday mornings.' },
      { name: 'Attingal Market', distance: '28 km', specialty: 'Coconut & Banana', tip: 'Coconut prices are ₹3-5 higher than local markets here.' },
      { name: 'Nedumangad Market', distance: '20 km', specialty: 'Tuber Crops', tip: 'Tapioca and yam fetch premium prices on Saturdays.' },
    ]
  },
  Kochi: {
    nearby: ['Ernakulam Market', 'Aluva Market', 'Angamaly Market'],
    prices: [
      { crop: 'Coconut', icon: '🥥', price: 38, unit: 'per piece', trend: 'up', change: '+₹3' },
      { crop: 'Pepper', icon: '🌶️', price: 650, unit: 'per kg', trend: 'up', change: '+₹50' },
      { crop: 'Banana', icon: '🍌', price: 30, unit: 'per dozen', trend: 'up', change: '+₹2' },
      { crop: 'Pineapple', icon: '🍍', price: 40, unit: 'per piece', trend: 'up', change: '+₹5' },
      { crop: 'Rice', icon: '🌾', price: 46, unit: 'per kg', trend: 'up', change: '+₹1' },
      { crop: 'Rubber', icon: '🌳', price: 188, unit: 'per kg', trend: 'down', change: '-₹3' },
    ],
    bestMarkets: [
      { name: 'Ernakulam Market', distance: '3 km', specialty: 'All Crops', tip: 'Largest market in Kerala — best for bulk selling of coconut and pepper.' },
      { name: 'Angamaly Market', distance: '25 km', specialty: 'Pineapple & Banana', tip: 'Pineapple prices are ₹8-10 higher due to export demand.' },
      { name: 'Aluva Market', distance: '18 km', specialty: 'Spices & Rice', tip: 'Rice and spice traders offer better rates on Tuesdays and Fridays.' },
    ]
  },
  Kozhikode: {
    nearby: ['SM Street Market', 'Mavoor Road Market', 'Feroke Market'],
    prices: [
      { crop: 'Coconut', icon: '🥥', price: 33, unit: 'per piece', trend: 'stable', change: '₹0' },
      { crop: 'Pepper', icon: '🌶️', price: 640, unit: 'per kg', trend: 'up', change: '+₹30' },
      { crop: 'Ginger', icon: '🫚', price: 85, unit: 'per kg', trend: 'up', change: '+₹8' },
      { crop: 'Banana', icon: '🍌', price: 26, unit: 'per dozen', trend: 'down', change: '-₹2' },
      { crop: 'Cashew', icon: '🥜', price: 120, unit: 'per kg', trend: 'up', change: '+₹10' },
      { crop: 'Rice', icon: '🌾', price: 45, unit: 'per kg', trend: 'stable', change: '₹0' },
    ],
    bestMarkets: [
      { name: 'SM Street Market', distance: '1 km', specialty: 'Spices & Cashew', tip: 'Best market for cashew and pepper — traders from Gulf countries buy here.' },
      { name: 'Feroke Market', distance: '12 km', specialty: 'Coconut & Ginger', tip: 'Ginger prices are consistently ₹10 higher than other Kozhikode markets.' },
      { name: 'Vadakara Market', distance: '40 km', specialty: 'All Crops', tip: 'Wholesale rates for coconut are best here during harvest season.' },
    ]
  },
  Thrissur: {
    nearby: ['Thrissur Round Market', 'Chalakudy Market', 'Irinjalakuda Market'],
    prices: [
      { crop: 'Banana', icon: '🍌', price: 32, unit: 'per dozen', trend: 'up', change: '+₹4' },
      { crop: 'Coconut', icon: '🥥', price: 36, unit: 'per piece', trend: 'up', change: '+₹2' },
      { crop: 'Rubber', icon: '🌳', price: 186, unit: 'per kg', trend: 'down', change: '-₹4' },
      { crop: 'Pepper', icon: '🌶️', price: 635, unit: 'per kg', trend: 'up', change: '+₹25' },
      { crop: 'Jackfruit', icon: '🍈', price: 15, unit: 'per kg', trend: 'up', change: '+₹2' },
      { crop: 'Rice', icon: '🌾', price: 45, unit: 'per kg', trend: 'stable', change: '₹0' },
    ],
    bestMarkets: [
      { name: 'Thrissur Round Market', distance: '2 km', specialty: 'Banana & Vegetables', tip: 'Nendran banana fetches ₹5-8 more per dozen here than village markets.' },
      { name: 'Chalakudy Market', distance: '22 km', specialty: 'Rubber & Coconut', tip: 'Rubber sheet prices are best here — check rates before selling elsewhere.' },
      { name: 'Guruvayur Market', distance: '28 km', specialty: 'Flowers & Fruits', tip: 'Temple town demand keeps fruit prices high throughout the year.' },
    ]
  },
  Palakkad: {
    nearby: ['Palakkad Town Market', 'Ottapalam Market', 'Mannarkkad Market'],
    prices: [
      { crop: 'Rice', icon: '🌾', price: 48, unit: 'per kg', trend: 'up', change: '+₹3' },
      { crop: 'Coconut', icon: '🥥', price: 34, unit: 'per piece', trend: 'stable', change: '₹0' },
      { crop: 'Groundnut', icon: '🥜', price: 75, unit: 'per kg', trend: 'up', change: '+₹5' },
      { crop: 'Mango', icon: '🥭', price: 60, unit: 'per kg', trend: 'up', change: '+₹10' },
      { crop: 'Watermelon', icon: '🍉', price: 18, unit: 'per kg', trend: 'down', change: '-₹2' },
      { crop: 'Sugarcane', icon: '🌿', price: 35, unit: 'per kg', trend: 'stable', change: '₹0' },
    ],
    bestMarkets: [
      { name: 'Palakkad Town Market', distance: '3 km', specialty: 'Rice & Grains', tip: 'Largest rice trading hub in Kerala — best rates for paddy farmers.' },
      { name: 'Ottapalam Market', distance: '30 km', specialty: 'Mango & Fruits', tip: 'Alphonso mango prices are ₹15-20 higher here during peak season.' },
      { name: 'Mannarkkad Market', distance: '45 km', specialty: 'Forest Produce', tip: 'Honey and forest products fetch premium prices from Wayanad traders.' },
    ]
  },
  Kottayam: {
    nearby: ['Kottayam Town Market', 'Changanacherry Market', 'Pala Market'],
    prices: [
      { crop: 'Rubber', icon: '🌳', price: 185, unit: 'per kg', trend: 'down', change: '-₹5' },
      { crop: 'Coconut', icon: '🥥', price: 34, unit: 'per piece', trend: 'up', change: '+₹1' },
      { crop: 'Banana', icon: '🍌', price: 27, unit: 'per dozen', trend: 'stable', change: '₹0' },
      { crop: 'Tapioca', icon: '🌿', price: 24, unit: 'per kg', trend: 'up', change: '+₹2' },
      { crop: 'Pepper', icon: '🌶️', price: 630, unit: 'per kg', trend: 'up', change: '+₹20' },
      { crop: 'Rice', icon: '🌾', price: 45, unit: 'per kg', trend: 'stable', change: '₹0' },
    ],
    bestMarkets: [
      { name: 'Kottayam Town Market', distance: '2 km', specialty: 'Rubber & Spices', tip: 'Rubber sheet RSI grade fetches best price here — check daily rates.' },
      { name: 'Pala Market', distance: '25 km', specialty: 'Tapioca & Banana', tip: 'Tapioca prices are ₹3-4 higher in Pala due to processing unit demand.' },
      { name: 'Changanacherry Market', distance: '18 km', specialty: 'All Crops', tip: 'Good wholesale rates for coconut and pepper on Monday mornings.' },
    ]
  },
  Idukki: {
    nearby: ['Thodupuzha Market', 'Munnar Market', 'Kumily Market'],
    prices: [
      { crop: 'Cardamom', icon: '🫚', price: 1200, unit: 'per kg', trend: 'down', change: '-₹50' },
      { crop: 'Pepper', icon: '🌶️', price: 660, unit: 'per kg', trend: 'up', change: '+₹60' },
      { crop: 'Ginger', icon: '🫚', price: 90, unit: 'per kg', trend: 'up', change: '+₹10' },
      { crop: 'Turmeric', icon: '🟡', price: 95, unit: 'per kg', trend: 'up', change: '+₹8' },
      { crop: 'Coffee', icon: '☕', price: 280, unit: 'per kg', trend: 'up', change: '+₹15' },
      { crop: 'Tea', icon: '🍵', price: 120, unit: 'per kg', trend: 'stable', change: '₹0' },
    ],
    bestMarkets: [
      { name: 'Kumily Spice Market', distance: '15 km', specialty: 'Cardamom & Spices', tip: 'Best cardamom auction prices in Kerala — sell here for maximum returns.' },
      { name: 'Thodupuzha Market', distance: '20 km', specialty: 'All Hill Crops', tip: 'Coffee and pepper prices are ₹20-30 higher than Munnar market.' },
      { name: 'Munnar Tea Auction', distance: '10 km', specialty: 'Tea & Coffee', tip: 'Tea auction held every Wednesday — premium grades fetch ₹150+ per kg.' },
    ]
  },
  Wayanad: {
    nearby: ['Kalpetta Market', 'Mananthavady Market', 'Sulthan Bathery Market'],
    prices: [
      { crop: 'Coffee', icon: '☕', price: 275, unit: 'per kg', trend: 'up', change: '+₹12' },
      { crop: 'Pepper', icon: '🌶️', price: 655, unit: 'per kg', trend: 'up', change: '+₹45' },
      { crop: 'Ginger', icon: '🫚', price: 88, unit: 'per kg', trend: 'up', change: '+₹9' },
      { crop: 'Banana', icon: '🍌', price: 24, unit: 'per dozen', trend: 'stable', change: '₹0' },
      { crop: 'Honey', icon: '🍯', price: 350, unit: 'per kg', trend: 'up', change: '+₹20' },
      { crop: 'Turmeric', icon: '🟡', price: 92, unit: 'per kg', trend: 'up', change: '+₹6' },
    ],
    bestMarkets: [
      { name: 'Sulthan Bathery Market', distance: '8 km', specialty: 'Coffee & Spices', tip: 'Coffee cherry prices are highest here — sell within 24 hours of harvest.' },
      { name: 'Mananthavady Market', distance: '20 km', specialty: 'Honey & Forest Produce', tip: 'Forest honey fetches ₹100 more per kg here than Kalpetta market.' },
      { name: 'Kalpetta Market', distance: '5 km', specialty: 'All Crops', tip: 'Ginger and turmeric prices peak here during November-December.' },
    ]
  }
};

// District coordinates for GPS matching
const districtCoords = {
  Thiruvananthapuram: { lat: 8.5241, lon: 76.9366 },
  Kochi:              { lat: 9.9312, lon: 76.2673 },
  Kozhikode:          { lat: 11.2588, lon: 75.7804 },
  Thrissur:           { lat: 10.5276, lon: 76.2144 },
  Palakkad:           { lat: 10.7867, lon: 76.6548 },
  Kottayam:           { lat: 9.5916, lon: 76.5222 },
  Idukki:             { lat: 9.9189, lon: 77.1025 },
  Wayanad:            { lat: 11.6854, lon: 76.1320 },
};

function getNearestDistrict(lat, lon) {
  let nearest = null, minDist = Infinity;
  for (const [district, coords] of Object.entries(districtCoords)) {
    const d = Math.sqrt(Math.pow(lat - coords.lat, 2) + Math.pow(lon - coords.lon, 2));
    if (d < minDist) { minDist = d; nearest = district; }
  }
  return nearest;
}

export default function MarketPrices() {
  const router = useRouter();
  const [selectedLocation, setSelectedLocation] = useState('');
  const [data, setData] = useState(null);
  const [inputText, setInputText] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState('');

  useEffect(() => {
    if (!localStorage.getItem('farmerLoggedIn')) {
      router.push('/login');
    }
  }, []);

  const handleLocationSelect = (loc) => {
    setSelectedLocation(loc);
    setData(marketData[loc]);
    setGpsError('');
  };

  const handleTextSearch = () => {
    const input = inputText.trim();
    if (!input) return;
    const match = Object.keys(marketData).find(d =>
      d.toLowerCase().includes(input.toLowerCase()) ||
      input.toLowerCase().includes(d.toLowerCase())
    );
    if (match) {
      handleLocationSelect(match);
    } else {
      setGpsError(`"${input}" not found. Try a Kerala district name or use GPS.`);
    }
  };

  const handleGPS = () => {
    if (!navigator.geolocation) {
      setGpsError('Geolocation is not supported by your browser.');
      return;
    }
    setGpsLoading(true);
    setGpsError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nearest = getNearestDistrict(pos.coords.latitude, pos.coords.longitude);
        setGpsLoading(false);
        handleLocationSelect(nearest);
      },
      () => {
        setGpsLoading(false);
        setGpsError('Could not get your location. Please allow location access or type your location.');
      }
    );
  };

  return (
    <div className={styles.container}>
      <Navbar />
      <main className={styles.main}>
        <h1>💰 Market Price Updates</h1>
        <p className={styles.subtitle}>Enter your location to see nearby market prices and best selling spots</p>

        {!selectedLocation ? (
          <div className={styles.locationBox}>
            <div className={styles.inputRow}>
              <input
                className={styles.locationInput}
                type="text"
                placeholder="Type your location (e.g. Kochi, Wayanad, Idukki...)"
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleTextSearch()}
              />
              <button className={styles.searchBtn} onClick={handleTextSearch}>🔍 Search</button>
              <button className={styles.gpsBtn} onClick={handleGPS} disabled={gpsLoading}>
                {gpsLoading ? '...' : '📡 Use My Location'}
              </button>
            </div>
            {gpsError && <p className={styles.gpsError}>{gpsError}</p>}
            <p className={styles.orText}>— or pick a district —</p>
            <div className={styles.locationGrid}>
              {Object.keys(marketData).map(loc => (
                <button key={loc} className={styles.locationBtn} onClick={() => handleLocationSelect(loc)}>
                  📍 {loc}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className={styles.locationHeader}>
              <span>📍 {selectedLocation}</span>
              <button className={styles.changeBtn} onClick={() => { setSelectedLocation(''); setData(null); }}>Change Location</button>
            </div>

            <h2 className={styles.sectionTitle}>🏪 Nearby Markets</h2>
            <div className={styles.nearbyList}>
              {data.nearby.map((m, i) => (
                <span key={i} className={styles.nearbyTag}>🏬 {m}</span>
              ))}
            </div>

            <h2 className={styles.sectionTitle}>📊 Today's Prices</h2>
            <div className={styles.priceGrid}>
              {data.prices.map((item, i) => (
                <div key={i} className={styles.priceCard}>
                  <span className={styles.icon}>{item.icon}</span>
                  <h3>{item.crop}</h3>
                  <p className={styles.price}>₹{item.price}</p>
                  <p className={styles.unit}>{item.unit}</p>
                  <p className={item.trend === 'up' ? styles.trendUp : item.trend === 'down' ? styles.trendDown : styles.trendStable}>
                    {item.trend === 'up' ? '📈' : item.trend === 'down' ? '📉' : '➡️'} {item.change}
                  </p>
                </div>
              ))}
            </div>

            <h2 className={styles.sectionTitle}>⭐ Best Markets to Sell — Higher Prices</h2>
            <div className={styles.bestGrid}>
              {data.bestMarkets.map((m, i) => (
                <div key={i} className={styles.bestCard}>
                  <div className={styles.bestHeader}>
                    <span className={styles.bestName}>🏆 {m.name}</span>
                    <span className={styles.distance}>📍 {m.distance}</span>
                  </div>
                  <span className={styles.specialty}>🌾 {m.specialty}</span>
                  <p className={styles.tip}>💡 {m.tip}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
