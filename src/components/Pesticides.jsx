import { useState, useEffect } from 'react';
import styles from '../styles/Pesticides.module.css';

export default function Pesticides() {
  const [items, setItems] = useState([]);
  const [type, setType] = useState('pesticides');

  useEffect(() => {
    fetchItems();
  }, [type]);

  const fetchItems = () => {
    const data = {
      pesticides: [
        { id: 1, name: 'Neem Oil', type: 'Organic Pesticide', usage: 'Aphids, Whiteflies, Mites', dosage: '5ml/liter water', description: 'Natural pesticide from neem seeds. Safe for beneficial insects. Spray early morning or evening.' },
        { id: 2, name: 'Bordeaux Mixture', type: 'Fungicide', usage: 'Fungal diseases in coconut, pepper', dosage: '1% solution (10g/liter)', description: 'Copper-based fungicide. Controls leaf spot, blight. Apply before monsoon.' },
        { id: 3, name: 'Trichoderma', type: 'Bio-fungicide', usage: 'Root rot, wilt diseases', dosage: '5g/liter for soil drench', description: 'Biological control agent. Protects roots from fungal attack. Mix with organic manure.' },
        { id: 4, name: 'Bacillus thuringiensis (Bt)', type: 'Bio-pesticide', usage: 'Caterpillars, leaf eaters', dosage: '1-2g/liter water', description: 'Bacterial pesticide. Controls diamond back moth, fruit borers. Safe for humans and animals.' },
        { id: 5, name: 'Pseudomonas', type: 'Bio-fungicide', usage: 'Bacterial wilt, root diseases', dosage: '10ml/liter for seedling treatment', description: 'Beneficial bacteria. Protects against soil-borne diseases. Use during transplanting.' },
        { id: 6, name: 'Panchagavya', type: 'Organic Growth Promoter', usage: 'Overall plant health', dosage: '30ml/liter as foliar spray', description: 'Traditional Kerala formula. Mix of cow products. Boosts immunity and growth.' }
      ],
      fertilizers: [
        { id: 1, name: 'Urea (46% N)', type: 'Nitrogen Fertilizer', usage: 'Leaf growth, green color', dosage: '50-100 kg/hectare', description: 'Quick nitrogen source. Apply in split doses. Best for rice, vegetables during vegetative stage.' },
        { id: 2, name: 'DAP (18-46-0)', type: 'Phosphorus Fertilizer', usage: 'Root development, flowering', dosage: '100-150 kg/hectare', description: 'Di-ammonium phosphate. Apply as basal dose before planting. Good for all crops.' },
        { id: 3, name: 'Muriate of Potash (MOP)', type: 'Potassium Fertilizer', usage: 'Fruit quality, disease resistance', dosage: '50-75 kg/hectare', description: 'Essential for coconut, banana, pepper. Improves fruit size and quality. Apply in 2-3 splits.' },
        { id: 4, name: 'Compost', type: 'Organic Fertilizer', usage: 'Soil health, all nutrients', dosage: '5-10 tons/hectare', description: 'Decomposed organic matter. Improves soil structure. Apply before planting or as top dressing.' },
        { id: 5, name: 'Vermicompost', type: 'Organic Fertilizer', usage: 'Rich in nutrients and microbes', dosage: '2-3 tons/hectare', description: 'Earthworm compost. High quality organic fertilizer. Excellent for vegetables and fruits.' },
        { id: 6, name: 'NPK 19-19-19', type: 'Complex Fertilizer', usage: 'Balanced nutrition', dosage: '200-300 kg/hectare', description: 'All-purpose fertilizer. Contains N, P, K in equal ratio. Good for all crops at all stages.' },
        { id: 7, name: 'Bone Meal', type: 'Organic Phosphorus', usage: 'Flowering and fruiting', dosage: '100-200 kg/hectare', description: 'Slow-release phosphorus. Good for fruit trees. Mix with soil during planting.' },
        { id: 8, name: 'Neem Cake', type: 'Organic Fertilizer + Pesticide', usage: 'Nutrition + pest control', dosage: '250-500 kg/hectare', description: 'Byproduct of neem oil. Acts as fertilizer and pest repellent. Apply to soil.' }
      ]
    };
    setItems(data[type]);
  };

  return (
    <section id="pesticides" className={styles.section}>
      <h2>🧪 Pesticides & Fertilizers Guide</h2>
      <div className={styles.tabs}>
        <button onClick={() => setType('pesticides')} className={type === 'pesticides' ? styles.active : ''}>
          🐛 Pesticides
        </button>
        <button onClick={() => setType('fertilizers')} className={type === 'fertilizers' ? styles.active : ''}>
          🌱 Fertilizers
        </button>
      </div>
      <div className={styles.grid}>
        {items.map((item) => (
          <div key={item.id} className={styles.card}>
            <h3>{item.name}</h3>
            <p><strong>Type:</strong> {item.type}</p>
            <p><strong>Usage:</strong> {item.usage}</p>
            <p><strong>Dosage:</strong> {item.dosage}</p>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
