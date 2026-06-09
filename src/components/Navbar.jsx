import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('farmerLoggedIn');
    router.push('/login');
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/home" className={styles.logo}>കേരള കർഷക സഹായി</Link>
        <ul className={styles.navLinks}>
          <li><Link href="/home">Home</Link></li>
          <li><Link href="/weather">Weather</Link></li>
          <li><Link href="/crops">Crops</Link></li>
          <li><Link href="/disease-detection">Disease Detection</Link></li>
          <li><Link href="/market-prices">Market Prices</Link></li>
          <li><Link href="/schemes">Schemes</Link></li>
          <li><Link href="/ai-assistant">AI Chat</Link></li>
          <li><button onClick={handleLogout} className={styles.logoutBtn}>Logout</button></li>
        </ul>
      </div>
    </nav>
  );
}
