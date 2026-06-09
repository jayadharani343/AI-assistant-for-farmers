import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroBanner from '../components/HeroBanner';
import styles from '../styles/Home.module.css';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    if (!localStorage.getItem('farmerLoggedIn')) {
      router.push('/login');
    }
  }, []);

  return (
    <div className={styles.container}>
      <Navbar />
      <HeroBanner />
      <main className={styles.main}>
        <section className={styles.features}>
          <h2>KrishiAI Services</h2>
          <div className={styles.featureGrid}>
            <div className={styles.featureCard} onClick={() => router.push('/weather')}>
              <span className={styles.icon}>🌤️</span>
              <h3>Weather Forecast</h3>
              <p>Rain alerts, temperature & humidity</p>
            </div>
            <div className={styles.featureCard} onClick={() => router.push('/crops')}>
              <span className={styles.icon}>🌾</span>
              <h3>Crop Advisory</h3>
              <p>Seasonal crop recommendations</p>
            </div>
            <div className={styles.featureCard} onClick={() => router.push('/disease-detection')}>
              <span className={styles.icon}>🔬</span>
              <h3>Disease Detection</h3>
              <p>AI-powered leaf analysis</p>
            </div>
            <div className={styles.featureCard} onClick={() => router.push('/pesticides')}>
              <span className={styles.icon}>🧪</span>
              <h3>Fertilizer Guide</h3>
              <p>Pesticides & fertilizer recommendations</p>
            </div>
            <div className={styles.featureCard} onClick={() => router.push('/market-prices')}>
              <span className={styles.icon}>💰</span>
              <h3>Market Prices</h3>
              <p>Real-time crop prices</p>
            </div>
            <div className={styles.featureCard} onClick={() => router.push('/schemes')}>
              <span className={styles.icon}>🏛️</span>
              <h3>Govt Schemes</h3>
              <p>Subsidies, insurance & loans</p>
            </div>
            <div className={styles.featureCard} onClick={() => router.push('/ai-assistant')}>
              <span className={styles.icon}>🤖</span>
              <h3>AI Chat Assistant</h3>
              <p>24/7 farming guidance in Malayalam</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
