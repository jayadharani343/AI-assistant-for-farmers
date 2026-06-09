import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import styles from '../styles/Schemes.module.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ongoingSchemes = [
  {
    id: 1,
    name: 'PM-KISAN',
    type: 'Subsidy',
    description: 'Direct income support of ₹6000/year to all landholding farmer families across India in 3 equal installments.',
    benefit: '₹6000 per year in 3 installments',
    eligibility: 'All landholding farmers',
    deadline: 'Ongoing — Rolling applications',
    link: 'https://pmkisan.gov.in',
    image: 'https://upload.wikimedia.org/wikipedia/en/3/3b/PM_Kisan_logo.jpg'
  },
  {
    id: 2,
    name: 'Pradhan Mantri Fasal Bima Yojana',
    type: 'Insurance',
    description: 'Comprehensive crop insurance scheme providing financial support to farmers suffering crop loss due to natural calamities, pests and diseases.',
    benefit: 'Full coverage against crop loss at low premium',
    eligibility: 'All farmers growing notified crops',
    deadline: 'Ongoing — Season-wise enrollment',
    link: 'https://pmfby.gov.in',
    image: 'https://pmfby.gov.in/images/pmfby-logo.png'
  },
  {
    id: 3,
    name: 'Kisan Credit Card (KCC)',
    type: 'Loan',
    description: 'Provides farmers with affordable credit for agricultural needs including crop cultivation, post-harvest expenses and allied activities.',
    benefit: 'Low interest loans up to ₹3 lakhs at 4% interest',
    eligibility: 'All farmers with land records',
    deadline: 'Ongoing — Apply at nearest bank',
    link: 'https://www.nabard.org',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Kisan_Credit_Card.jpg/320px-Kisan_Credit_Card.jpg'
  },
  {
    id: 4,
    name: 'Kerala Karshaka Kshemanidhi',
    type: 'Welfare',
    description: 'Kerala state welfare fund providing pension and financial assistance to registered farmers and agricultural workers.',
    benefit: '₹1200/month pension after age 60',
    eligibility: 'Registered Kerala farmers aged 18-60',
    deadline: 'Ongoing — Register at Krishi Bhavan',
    link: 'https://www.keralaagriculture.gov.in',
    image: 'https://www.keralaagriculture.gov.in/wp-content/uploads/2020/01/logo.png'
  },
  {
    id: 5,
    name: 'Soil Health Card Scheme',
    type: 'Advisory',
    description: 'Provides farmers with soil health cards containing crop-wise recommendations for nutrients and fertilizers for individual farms.',
    benefit: 'Free soil testing and nutrient recommendations',
    eligibility: 'All farmers across India',
    deadline: 'Ongoing — Apply at Krishi Bhavan',
    link: 'https://soilhealth.dac.gov.in',
    image: 'https://soilhealth.dac.gov.in/Content/images/logo.png'
  },
  {
    id: 6,
    name: 'PM Kisan Maandhan Yojana',
    type: 'Pension',
    description: 'Voluntary and contributory pension scheme for small and marginal farmers to provide social security during old age.',
    benefit: '₹3000/month pension after age 60',
    eligibility: 'Small & marginal farmers aged 18-40',
    deadline: 'Ongoing — Enroll at CSC centers',
    link: 'https://maandhan.in',
    image: 'https://maandhan.in/assets/images/logo.png'
  }
];

const upcomingSchemes = [
  {
    id: 7,
    name: 'Kerala Organic Farming Mission 2025',
    type: 'Subsidy',
    description: 'State government initiative to convert 25% of Kerala farmland to certified organic farming by 2025 with financial incentives.',
    benefit: '₹10,000/hectare subsidy for organic conversion',
    eligibility: 'All Kerala farmers willing to adopt organic practices',
    deadline: 'Launching: August 2025',
    link: 'https://www.keralaagriculture.gov.in',
    image: 'https://www.keralaagriculture.gov.in/wp-content/uploads/2020/01/logo.png'
  },
  {
    id: 8,
    name: 'Digital Agriculture Mission',
    type: 'Technology',
    description: 'National mission to build digital infrastructure for farmers including AI-based crop advisory, drone surveys and digital crop planning.',
    benefit: 'Free digital tools, drone access and AI advisory',
    eligibility: 'All registered farmers with Aadhaar-linked land records',
    deadline: 'Launching: September 2025',
    link: 'https://agricoop.nic.in',
    image: 'https://agricoop.nic.in/sites/default/files/DAC%26FW%20LOGO_0.png'
  },
  {
    id: 9,
    name: 'Kerala Spice Park Scheme',
    type: 'Infrastructure',
    description: 'Establishment of spice processing parks in Idukki and Wayanad to help pepper, cardamom and ginger farmers add value to their produce.',
    benefit: 'Subsidized processing units and market linkage',
    eligibility: 'Spice farmers in Idukki, Wayanad, Kozhikode',
    deadline: 'Launching: October 2025',
    link: 'https://www.keralaagriculture.gov.in',
    image: 'https://www.keralaagriculture.gov.in/wp-content/uploads/2020/01/logo.png'
  },
  {
    id: 10,
    name: 'PM Kusum Solar Pump Expansion',
    type: 'Energy',
    description: 'Expansion of solar pump scheme to provide solar-powered irrigation to 10 lakh more farmers reducing electricity costs significantly.',
    benefit: '90% subsidy on solar irrigation pumps',
    eligibility: 'Farmers with irrigated land without grid power',
    deadline: 'Launching: July 2025',
    link: 'https://mnre.gov.in',
    image: 'https://mnre.gov.in/img/mnre_logo.png'
  }
];

const suggestedSchemes = [
  {
    id: 11,
    name: 'NABARD Watershed Development',
    type: 'Suggested',
    description: 'Ideal for Kerala hill farmers — funds watershed management, soil conservation and water harvesting in degraded lands.',
    benefit: '₹12,000/hectare for watershed treatment',
    eligibility: 'Farmers in watershed project areas',
    link: 'https://www.nabard.org',
    image: 'https://www.nabard.org/images/nabard-logo.png'
  },
  {
    id: 12,
    name: 'Rashtriya Krishi Vikas Yojana',
    type: 'Suggested',
    description: 'Best for Kerala coconut and rubber farmers — provides infrastructure grants for farm mechanization and post-harvest management.',
    benefit: 'Grants up to ₹25 lakhs for farm infrastructure',
    eligibility: 'Farmer groups and FPOs',
    link: 'https://rkvy.nic.in',
    image: 'https://rkvy.nic.in/static/images/rkvy-logo.png'
  },
  {
    id: 13,
    name: 'National Horticulture Mission',
    type: 'Suggested',
    description: 'Perfect for Kerala banana, pineapple and vegetable farmers — subsidies on planting material, drip irrigation and cold storage.',
    benefit: '50% subsidy on horticulture infrastructure',
    eligibility: 'Horticulture farmers across Kerala',
    link: 'https://nhm.nic.in',
    image: 'https://nhm.nic.in/images/logo.png'
  }
];

export default function GovernmentSchemes() {
  const router = useRouter();
  const [tab, setTab] = useState('ongoing');

  useEffect(() => {
    if (!localStorage.getItem('farmerLoggedIn')) {
      router.push('/login');
    }
  }, []);

  const displaySchemes = tab === 'ongoing' ? ongoingSchemes : tab === 'upcoming' ? upcomingSchemes : suggestedSchemes;

  return (
    <div className={styles.container}>
      <Navbar />
      <main className={styles.main}>
        <h1>🏛️ Government Schemes</h1>
        <p className={styles.subtitle}>Subsidies, Insurance, Loans & Welfare for Kerala Farmers</p>

        <div className={styles.tabs}>
          <button className={tab === 'ongoing' ? styles.activeTab : styles.tab} onClick={() => setTab('ongoing')}>✅ Ongoing Schemes</button>
          <button className={tab === 'upcoming' ? styles.activeTab : styles.tab} onClick={() => setTab('upcoming')}>🔜 Upcoming Schemes</button>
          <button className={tab === 'suggested' ? styles.activeTab : styles.tab} onClick={() => setTab('suggested')}>💡 Suggested for You</button>
        </div>

        <div className={styles.schemeGrid}>
          {displaySchemes.map((scheme) => (
            <div key={scheme.id} className={styles.schemeCard}>
              <div className={styles.imageWrapper}>
                <img
                  src={scheme.image}
                  alt={scheme.name}
                  className={styles.schemeImage}
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
              <span className={styles.badge}>{scheme.type}</span>
              <h3>{scheme.name}</h3>
              <p className={styles.description}>{scheme.description}</p>
              <p><strong>Benefit:</strong> {scheme.benefit}</p>
              <p><strong>Eligibility:</strong> {scheme.eligibility}</p>
              {scheme.deadline && <p className={styles.deadline}>🗓️ {scheme.deadline}</p>}
              <a href={scheme.link} target="_blank" rel="noopener noreferrer" className={styles.applyBtn}>
                {tab === 'upcoming' ? 'Know More' : 'Apply Now'}
              </a>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
