import { motion } from 'framer-motion';
import './Portfolio.css';

const Portfolio = ({ investments, passed }) => {
  return (
    <motion.div 
      className="portfolio card"
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.5 }}
    >
      <h2 className="portfolio-title">
        <span className="portfolio-icon">📈</span>
        Portfolio
      </h2>

      <div className="portfolio-section">
        <h3 className="section-title text-mint">
          <span>🍬</span> Investments ({investments.length})
        </h3>
        <div className="portfolio-list">
          {investments.length === 0 ? (
            <p className="empty-message">No investments yet...</p>
          ) : (
            investments.map((startup, index) => (
              <motion.div 
                key={startup.id}
                className="portfolio-item invested"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="item-info">
                  <span className="item-avatar">{startup.elfAvatar}</span>
                  <div className="item-details">
                    <span className="item-name">{startup.startupName}</span>
                    <span className="item-amount mono">
                      -{startup.askAmount} CC
                    </span>
                  </div>
                </div>
                <div className={`item-status ${startup.wasSuccessful ? 'success' : 'pending'}`}>
                  {startup.wasSuccessful !== undefined 
                    ? (startup.wasSuccessful ? '✓' : '✗')
                    : '⏳'
                  }
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      <div className="portfolio-section">
        <h3 className="section-title text-red">
          <span>🪨</span> Passed ({passed.length})
        </h3>
        <div className="portfolio-list">
          {passed.length === 0 ? (
            <p className="empty-message">No passes yet...</p>
          ) : (
            passed.map((startup, index) => (
              <motion.div 
                key={startup.id}
                className="portfolio-item passed"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="item-info">
                  <span className="item-avatar">{startup.elfAvatar}</span>
                  <div className="item-details">
                    <span className="item-name">{startup.startupName}</span>
                    <span className="item-category">{startup.category}</span>
                  </div>
                </div>
                <div className="item-missed">
                  {startup.hiddenSuccess >= 0.7 ? '😬' : '😌'}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Portfolio;

