import styles from '../styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p>&copy; 2026 Kerala Farmer Assistant. All rights reserved.</p>
        <p>Empowering Kerala Farmers with AI Technology</p>
      </div>
    </footer>
  );
}
