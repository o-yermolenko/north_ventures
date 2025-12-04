import { motion, AnimatePresence } from 'framer-motion';
import './PitchCard.css';

const PitchCard = ({ startup, onInvest, onPass, onAskQuestion, disabled, showResult, resultType }) => {
  if (!startup) return null;

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'low': return 'text-mint';
      case 'medium': return 'text-gold';
      case 'high': return 'text-red';
      default: return 'text-gold';
    }
  };

  return (
    <motion.div 
      className="pitch-card card"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <AnimatePresence>
        {showResult && (
          <motion.div 
            className={`result-overlay ${resultType}`}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <span className="result-icon">
              {resultType === 'invest' ? '🍬' : '🪨'}
            </span>
            <span className="result-text">
              {resultType === 'invest' ? 'INVESTED!' : 'PASSED'}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pitch-header">
        <div className="elf-info">
          <motion.div 
            className="elf-avatar"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            {startup.elfAvatar}
          </motion.div>
          <div className="elf-details">
            <span className="elf-name">{startup.elfName}</span>
            <span className="elf-experience">{startup.metrics.elfExperience} years experience</span>
          </div>
        </div>
        <div className={`risk-badge ${startup.riskLevel}`}>
          <span className={getRiskColor(startup.riskLevel)}>
            {startup.riskLevel.toUpperCase()} RISK
          </span>
        </div>
      </div>

      <div className="pitch-content">
        <div className="startup-header">
          <h2 className="startup-name">{startup.startupName}</h2>
          <span className="startup-category">{startup.category}</span>
        </div>
        
        <p className="startup-tagline">"{startup.tagline}"</p>
        
        <p className="startup-description">{startup.description}</p>
      </div>

      <div className="pitch-metrics">
        <div className="metric-card">
          <span className="metric-icon">😇</span>
          <div className="metric-info">
            <span className="metric-label">NPS Score</span>
            <span className="metric-value mono text-mint">{startup.metrics.nps}</span>
          </div>
          <div className="metric-bar">
            <div 
              className="metric-bar-fill mint" 
              style={{ width: `${startup.metrics.nps}%` }}
            />
          </div>
        </div>
        
        <div className="metric-card">
          <span className="metric-icon">🍭</span>
          <div className="metric-info">
            <span className="metric-label">CAC</span>
            <span className="metric-value mono text-gold">{startup.metrics.cac}</span>
          </div>
          <div className="metric-bar">
            <div 
              className="metric-bar-fill gold" 
              style={{ width: `${startup.metrics.cac}%` }}
            />
          </div>
        </div>
        
        <div className="metric-card full-width">
          <span className="metric-icon">🎯</span>
          <div className="metric-info">
            <span className="metric-label">Market Size</span>
            <span className="metric-value">{startup.metrics.marketSize}</span>
          </div>
        </div>
      </div>

      <div className="pitch-deal">
        <div className="deal-info">
          <div className="deal-item">
            <span className="deal-label">Asking</span>
            <span className="deal-value mono text-gold">
              🍬 {startup.askAmount} CC
            </span>
          </div>
          <div className="deal-item">
            <span className="deal-label">Valuation</span>
            <span className="deal-value mono">
              {startup.valuation.toLocaleString()} CC
            </span>
          </div>
          <div className="deal-item">
            <span className="deal-label">Equity</span>
            <span className="deal-value mono text-mint">
              {Math.round((startup.askAmount / startup.valuation) * 100)}%
            </span>
          </div>
        </div>
      </div>

      <div className="pitch-actions">
        <motion.button 
          className="action-btn invest"
          onClick={() => onInvest(startup)}
          disabled={disabled}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="btn-icon">🍬</span>
          <span className="btn-text">Invest</span>
        </motion.button>
        
        <motion.button 
          className="action-btn pass"
          onClick={() => onPass(startup)}
          disabled={disabled}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="btn-icon">🪨</span>
          <span className="btn-text">Pass</span>
        </motion.button>
        
        <motion.button 
          className="action-btn question"
          onClick={() => onAskQuestion(startup)}
          disabled={disabled}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="btn-icon">❓</span>
          <span className="btn-text">Q&A</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default PitchCard;

