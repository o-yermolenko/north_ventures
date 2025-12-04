import { motion } from 'framer-motion';
import './GameOver.css';

const GameOver = ({ stats, investments, onPlayAgain }) => {
  const { totalInvested, candyCoins, successfulDeals, dealsCount } = stats;
  
  const totalReturns = investments.reduce((acc, inv) => {
    if (inv.wasSuccessful) {
      return acc + (inv.askAmount * (1 + inv.hiddenSuccess * 2));
    }
    return acc;
  }, 0);

  const profit = Math.round(totalReturns - totalInvested);
  const roi = totalInvested > 0 ? Math.round((profit / totalInvested) * 100) : 0;
  
  const getGrade = () => {
    if (roi >= 50) return { grade: 'S', label: 'Legendary Santa VC!', emoji: '🎅👑' };
    if (roi >= 25) return { grade: 'A', label: 'Master Investor!', emoji: '🌟' };
    if (roi >= 10) return { grade: 'B', label: 'Solid Performance!', emoji: '⭐' };
    if (roi >= 0) return { grade: 'C', label: 'Room for Improvement', emoji: '📈' };
    if (roi >= -25) return { grade: 'D', label: 'Rough Season', emoji: '❄️' };
    return { grade: 'F', label: 'Coal for You!', emoji: '🪨' };
  };

  const gradeInfo = getGrade();

  return (
    <motion.div 
      className="game-over"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="game-over-content card">
        <motion.div 
          className="grade-section"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        >
          <span className="grade-emoji">{gradeInfo.emoji}</span>
          <div className="grade-badge">
            <span className="grade-letter">{gradeInfo.grade}</span>
          </div>
          <h1 className="grade-label">{gradeInfo.label}</h1>
        </motion.div>

        <motion.div 
          className="results-section"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="results-title">Season Results</h2>
          
          <div className="results-grid">
            <div className="result-item">
              <span className="result-icon">🍬</span>
              <div className="result-info">
                <span className="result-label">Total Invested</span>
                <span className="result-value mono">{totalInvested.toLocaleString()} CC</span>
              </div>
            </div>
            
            <div className="result-item">
              <span className="result-icon">💰</span>
              <div className="result-info">
                <span className="result-label">Total Returns</span>
                <span className="result-value mono text-mint">{Math.round(totalReturns).toLocaleString()} CC</span>
              </div>
            </div>
            
            <div className="result-item">
              <span className="result-icon">{profit >= 0 ? '📈' : '📉'}</span>
              <div className="result-info">
                <span className="result-label">Profit/Loss</span>
                <span className={`result-value mono ${profit >= 0 ? 'text-mint' : 'text-red'}`}>
                  {profit >= 0 ? '+' : ''}{profit.toLocaleString()} CC
                </span>
              </div>
            </div>
            
            <div className="result-item">
              <span className="result-icon">📊</span>
              <div className="result-info">
                <span className="result-label">ROI</span>
                <span className={`result-value mono ${roi >= 0 ? 'text-gold' : 'text-red'}`}>
                  {roi >= 0 ? '+' : ''}{roi}%
                </span>
              </div>
            </div>
          </div>

          <div className="deals-summary">
            <div className="deals-stat">
              <span className="deals-number text-mint">{successfulDeals}</span>
              <span className="deals-label">Successful Investments</span>
            </div>
            <div className="deals-divider">/</div>
            <div className="deals-stat">
              <span className="deals-number">{dealsCount}</span>
              <span className="deals-label">Total Deals</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="portfolio-review"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <h3>Portfolio Review</h3>
          <div className="portfolio-items">
            {investments.length === 0 ? (
              <p className="no-investments">You didn't make any investments! 🙀</p>
            ) : (
              investments.map((inv, index) => (
                <motion.div 
                  key={inv.id}
                  className={`portfolio-review-item ${inv.wasSuccessful ? 'success' : 'failed'}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <span className="item-emoji">{inv.elfAvatar}</span>
                  <span className="item-name">{inv.startupName}</span>
                  <span className={`item-result ${inv.wasSuccessful ? 'text-mint' : 'text-red'}`}>
                    {inv.wasSuccessful ? '✓ Success' : '✗ Failed'}
                  </span>
                </motion.div>
              ))
            )}
          </div>
        </motion.div>

        <motion.button 
          className="play-again-btn"
          onClick={onPlayAgain}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <span>🎄</span> Play Another Season
        </motion.button>
      </div>
    </motion.div>
  );
};

export default GameOver;

