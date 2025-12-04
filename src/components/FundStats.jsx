import { motion } from 'framer-motion';
import './FundStats.css';

const FundStats = ({ stats }) => {
  const { totalInvested, dealsCount, successfulDeals, totalRounds } = stats;
  
  const successRate = dealsCount > 0 
    ? Math.round((successfulDeals / dealsCount) * 100) 
    : 0;
  
  const irr = dealsCount > 0 
    ? Math.round((successfulDeals / dealsCount) * 35 - 5) 
    : 0;

  return (
    <motion.div 
      className="fund-stats card"
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.5 }}
    >
      <h2 className="stats-title">
        <span className="stats-icon">📊</span>
        Fund Performance
      </h2>
      
      <div className="stats-grid">
        <div className="stat-item">
          <span className="stat-label">Total Invested</span>
          <span className="stat-value mono text-gold">
            {totalInvested.toLocaleString()} CC
          </span>
        </div>
        
        <div className="stat-item">
          <span className="stat-label">Deals Made</span>
          <span className="stat-value mono">
            {dealsCount} / {totalRounds}
          </span>
        </div>
        
        <div className="stat-item">
          <span className="stat-label">Fund IRR</span>
          <span className={`stat-value mono ${irr >= 0 ? 'text-mint' : 'text-red'}`}>
            {irr >= 0 ? '+' : ''}{irr}%
          </span>
        </div>
        
        <div className="stat-item">
          <span className="stat-label">Success Rate</span>
          <span className="stat-value mono text-mint">{successRate}%</span>
        </div>
      </div>

      <div className="metrics-section">
        <h3 className="metrics-title">Key Metrics</h3>
        
        <div className="metric-row">
          <span className="metric-label">NPS Average</span>
          <div className="progress-bar">
            <motion.div 
              className="progress-bar-fill bg-gold"
              initial={{ width: 0 }}
              animate={{ width: `${stats.avgNPS || 0}%` }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </div>
          <span className="metric-value mono">{stats.avgNPS || 0}</span>
        </div>
        
        <div className="metric-row">
          <span className="metric-label">CAC Average</span>
          <div className="progress-bar">
            <motion.div 
              className="progress-bar-fill bg-red"
              initial={{ width: 0 }}
              animate={{ width: `${stats.avgCAC || 0}%` }}
              transition={{ delay: 0.6, duration: 0.8 }}
            />
          </div>
          <span className="metric-value mono">{stats.avgCAC || 0}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default FundStats;

