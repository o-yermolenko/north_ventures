import { motion, AnimatePresence } from 'framer-motion';
import './QuestionModal.css';

const questions = [
  "What's your competitive advantage against other toy startups?",
  "How do you plan to scale production during peak season?",
  "What's your customer acquisition strategy?",
  "Tell me about your team's experience in the toy industry.",
  "What happens if Santa doesn't include you in his catalog?",
  "How do you handle quality control at scale?",
];

const answers = {
  high: [
    "Well, Santa... *nervous laugh* ...we're still figuring that out!",
    "We have a strong vision... the details are, um, coming soon!",
    "Our team is very passionate! Experience is overrated, right?",
    "We'll figure it out as we go! That's the startup way!",
  ],
  medium: [
    "We have a solid plan and some early traction with test families.",
    "Our team has combined 20 years of experience in the field.",
    "We've already secured partnerships with three major distributors.",
    "Market research shows strong demand for our solution.",
  ],
  low: [
    "We've been profitable since month one with zero external funding!",
    "Our NPS is 95+ and customers keep coming back every season.",
    "We've patented our technology and have 3 years head start.",
    "Santa's workshop has already placed a preliminary order!",
  ],
};

const QuestionModal = ({ isOpen, onClose, startup, onDecision }) => {
  if (!startup) return null;

  const getRandomQuestion = () => {
    return questions[Math.floor(Math.random() * questions.length)];
  };

  const getAnswer = () => {
    const risk = startup.riskLevel;
    const answerPool = answers[risk];
    return answerPool[Math.floor(Math.random() * answerPool.length)];
  };

  const question = getRandomQuestion();
  const answer = getAnswer();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div 
            className="modal-content card"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <div className="modal-header">
              <h2>Q&A Session</h2>
              <span className="modal-subtitle">with {startup.elfName}</span>
            </div>

            <div className="qa-section">
              <div className="question-bubble santa">
                <span className="bubble-avatar">🎅</span>
                <div className="bubble-content">
                  <span className="bubble-label">You asked:</span>
                  <p>{question}</p>
                </div>
              </div>

              <div className="question-bubble elf">
                <span className="bubble-avatar">{startup.elfAvatar}</span>
                <div className="bubble-content">
                  <span className="bubble-label">{startup.elfName} answered:</span>
                  <p>{answer}</p>
                </div>
              </div>
            </div>

            <div className="modal-hint">
              <span className="hint-icon">💡</span>
              <p>
                Based on this answer, the risk level appears to be: 
                <span className={`risk-text ${startup.riskLevel}`}>
                  {startup.riskLevel.toUpperCase()}
                </span>
              </p>
            </div>

            <div className="modal-actions">
              <motion.button 
                className="modal-btn invest"
                onClick={() => onDecision('invest')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🍬 Invest Now
              </motion.button>
              <motion.button 
                className="modal-btn pass"
                onClick={() => onDecision('pass')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🪨 Pass
              </motion.button>
              <motion.button 
                className="modal-btn close"
                onClick={onClose}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Think More
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default QuestionModal;

