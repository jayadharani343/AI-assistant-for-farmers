import { useState, useEffect } from 'react';
import styles from '../styles/Crops.module.css';

export default function Crops() {
  const [crops, setCrops] = useState([]);
  const [season, setSeason] = useState('monsoon');

  useEffect(() => {
    fetchCrops();
  }, [season]);

  const fetchCrops = () => {
    const cropsData = {
      monsoon: [
        { id: 1, name: 'Rice (Paddy)', season: 'Monsoon', duration: '120-150 days', yield: '4-5 tons/hectare', description: 'Kerala\'s staple food crop. Best varieties: Jyothi, Aiswarya, Uma. Requires waterlogged conditions.' },
        { id: 2, name: 'Coconut', season: 'Monsoon', duration: 'Year-round', yield: '80-100 nuts/tree', description: 'Kerala\'s pride. Varieties: West Coast Tall, Chowghat Orange Dwarf. Thrives in coastal areas.' },
        { id: 3, name: 'Tapioca', season: 'Monsoon', duration: '8-10 months', yield: '25-30 tons/hectare', description: 'Important food crop. Varieties: Sree Visakham, H-226. Drought resistant and easy to grow.' },
        { id: 4, name: 'Ginger', season: 'Monsoon', duration: '8-9 months', yield: '15-20 tons/hectare', description: 'High value spice crop. Varieties: Maran, Mahima. Requires well-drained soil and shade.' }
      ],
      winter: [
        { id: 5, name: 'Vegetables (Beans, Cabbage)', season: 'Winter', duration: '60-90 days', yield: '10-15 tons/hectare', description: 'Winter vegetables grow well. Beans, cabbage, carrot, beetroot are popular choices.' },
        { id: 6, name: 'Banana', season: 'Winter', duration: '12-15 months', yield: '25-30 kg/plant', description: 'Popular varieties: Nendran, Robusta, Red Banana. Requires regular irrigation and organic manure.' },
        { id: 7, name: 'Turmeric', season: 'Winter', duration: '7-9 months', yield: '20-25 tons/hectare', description: 'High value spice. Varieties: Alleppey Supreme, Erode Local. Needs well-drained loamy soil.' },
        { id: 8, name: 'Pineapple', season: 'Winter', duration: '18-24 months', yield: '50-60 tons/hectare', description: 'Varieties: Kew, Mauritius. Grows well in laterite soil with good drainage.' }
      ],
      summer: [
        { id: 9, name: 'Pepper (Black Gold)', season: 'Summer', duration: '3-4 years to mature', yield: '2-3 kg/vine', description: 'Kerala\'s most valuable spice. Varieties: Panniyur-1, Karimunda. Requires support trees and shade.' },
        { id: 10, name: 'Cashew', season: 'Summer', duration: '3 years to bear', yield: '8-10 kg/tree', description: 'Thrives in laterite soil. Varieties: Vengurla-4, Bhaskara. Drought tolerant once established.' },
        { id: 11, name: 'Mango', season: 'Summer', duration: 'Seasonal fruiting', yield: '100-200 kg/tree', description: 'Popular varieties: Alphonso, Malgova, Neelum. Requires well-drained soil and full sunlight.' },
        { id: 12, name: 'Watermelon', season: 'Summer', duration: '90-100 days', yield: '25-30 tons/hectare', description: 'Summer cash crop. Varieties: Sugar Baby, Arka Manik. Needs sandy loam soil and irrigation.' }
      ]
    };
    setCrops(cropsData[season] || []);
  };

  return (
    <section id="crops" className={styles.crops}>
      <h2>🌾 Seasonal Crop Information</h2>
      <div className={styles.seasonTabs}>
        <button onClick={() => setSeason('monsoon')} className={season === 'monsoon' ? styles.active : ''}>
          🌧️ Monsoon (June-Sep)
        </button>
        <button onClick={() => setSeason('winter')} className={season === 'winter' ? styles.active : ''}>
          ❄️ Winter (Oct-Jan)
        </button>
        <button onClick={() => setSeason('summer')} className={season === 'summer' ? styles.active : ''}>
          ☀️ Summer (Feb-May)
        </button>
      </div>
      <div className={styles.cropGrid}>
        {crops.map((crop) => (
          <div key={crop.id} className={styles.cropCard}>
            <h3>🌱 {crop.name}</h3>
            <p><strong>Season:</strong> {crop.season}</p>
            <p><strong>Duration:</strong> {crop.duration}</p>
            <p><strong>Yield:</strong> {crop.yield}</p>
            <p>{crop.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
