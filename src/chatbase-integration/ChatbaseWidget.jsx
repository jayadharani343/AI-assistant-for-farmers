import { useState, useRef, useEffect } from 'react';
import styles from '../styles/Chatbase.module.css';

export default function ChatbaseWidget() {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'നമസ്കാരം! I am your Kerala Farming AI Assistant. Ask me anything about crops, diseases, fertilizers, or farming in Kerala.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    setMessages(prev => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'ai', text: data.response || data.error }]);
    } catch {
      setMessages(prev => [...prev, { role: 'ai', text: 'Error: Could not reach the AI service. Please make sure the backend is running.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <section className={styles.chatbase}>
      <h2>🌾 AI Assistant for Kerala Farmers</h2>
      <div className={styles.chatContainer}>
        <div className={styles.messages}>
          {messages.map((msg, i) => (
            <div key={i} className={msg.role === 'user' ? styles.userMsg : styles.aiMsg}>
              <span className={styles.bubble}>{msg.text}</span>
            </div>
          ))}
          {loading && (
            <div className={styles.aiMsg}>
              <span className={styles.bubble}>Thinking...</span>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        <div className={styles.inputRow}>
          <textarea
            className={styles.input}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about crops, diseases, weather, fertilizers..."
            rows={2}
          />
          <button className={styles.sendBtn} onClick={sendMessage} disabled={loading}>
            {loading ? '...' : 'Send'}
          </button>
        </div>
      </div>
    </section>
  );
}
