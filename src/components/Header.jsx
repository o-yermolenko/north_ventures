import { motion } from 'framer-motion';
import './Header.css';

const Header = ({ candyCoins, round, totalRounds, onExit }) => {
  return (
    <motion.header 
      className="header"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="header-top">
        <div className="logo-area">
          <motion.div 
            className="logo"
            whileHover={{ scale: 1.02 }}
          >
            <span className="logo-icon">🎄</span>
            <div className="logo-text">
              <h1>North Pole Ventures</h1>
              <span className="tagline">Est. 1824 • "Investing in Joy"</span>
            </div>
          </motion.div>
        </div>

        <motion.button
          className="exit-btn"
          onClick={onExit}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title="Exit to Home"
        >
          <span>🚪</span>
          <span>Exit</span>
        </motion.button>
      </div>

      <div className="header-bottom">
        <div className="round-indicator">
          <span className="round-label">PITCH ROUND</span>
          <span className="round-number mono">{round} / {totalRounds}</span>
        </div>

        <motion.div 
          className="candy-balance"
          whileHover={{ scale: 1.02 }}
          animate={{ 
            boxShadow: candyCoins < 200 
              ? ['0 0 10px rgba(196, 30, 58, 0.3)', '0 0 20px rgba(196, 30, 58, 0.5)', '0 0 10px rgba(196, 30, 58, 0.3)']
              : '0 0 10px rgba(255, 215, 0, 0.3)'
          }}
          transition={{ duration: 1, repeat: candyCoins < 200 ? Infinity : 0 }}
        >
          <span className="candy-icon">🍬</span>
          <div className="candy-info">
            <span className="candy-label">FUND BALANCE</span>
            <span className="candy-amount mono">{candyCoins.toLocaleString()} CC</span>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;

