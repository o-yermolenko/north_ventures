import { motion } from 'framer-motion';
import './StartScreen.css';

const StartScreen = ({ onStart, hasSavedGame }) => {
  return (
    <motion.div 
      className="start-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="start-content">
        <motion.div 
          className="logo-section"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <motion.span 
            className="main-logo"
            animate={{ 
              rotate: [0, -5, 5, -5, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            🎄
          </motion.span>
          <h1 className="game-title">North Pole Ventures</h1>
          <p className="game-subtitle">Santa's Venture Workshop</p>
        </motion.div>

        <motion.div 
          className="intro-text"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <p>
            Welcome, Santa! The elves have been busy innovating, and they need 
            <span className="highlight"> your investment</span> to bring their toy startups to life.
          </p>
          <p>
            You have <span className="highlight candy">🍬 1,000 Candy Coins</span> to invest 
            across <span className="highlight">10 pitches</span>. Choose wisely!
          </p>
        </motion.div>

        <motion.div 
          className="rules-section"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <h2>How to Play</h2>
          <div className="rules-grid">
            <div className="rule-item">
              <span className="rule-icon">🧝</span>
              <p>Elves will pitch their startup ideas</p>
            </div>
            <div className="rule-item">
              <span className="rule-icon">📊</span>
              <p>Review metrics: NPS, CAC, Risk Level</p>
            </div>
            <div className="rule-item">
              <span className="rule-icon">🍬</span>
              <p>Invest Candy Coins in promising startups</p>
            </div>
            <div className="rule-item">
              <span className="rule-icon">🪨</span>
              <p>Pass on risky or bad deals</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="metrics-preview"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <h3>Key Metrics Explained</h3>
          <div className="metric-explain">
            <span className="metric-badge nps">NPS</span>
            <span>Naughty/Nice Score — How "nice" is this idea for children?</span>
          </div>
          <div className="metric-explain">
            <span className="metric-badge cac">CAC</span>
            <span>Candy Acquisition Cost — Marketing spend to get one customer</span>
          </div>
        </motion.div>

        <div className="start-buttons">
          {hasSavedGame && (
            <motion.button 
              className="start-btn continue"
              onClick={() => onStart(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.4 }}
            >
              <span className="btn-icon">🎮</span>
              <span className="btn-text">Continue Game</span>
            </motion.button>
          )}

          <motion.button 
            className={`start-btn ${hasSavedGame ? 'secondary' : ''}`}
            onClick={() => onStart(false)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: hasSavedGame ? 1.1 : 1, duration: 0.4 }}
          >
            <span className="btn-icon">🎅</span>
            <span className="btn-text">{hasSavedGame ? 'New Game' : 'Start Investing!'}</span>
          </motion.button>
        </div>

        <motion.p 
          className="credits"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          Est. 1824 • "Investing in Joy Since Before It Was Cool"
        </motion.p>
      </div>
    </motion.div>
  );
};

export default StartScreen;

