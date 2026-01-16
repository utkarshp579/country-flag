import { Globe, RotateCcw } from "lucide-react";

const QuizResult = ({ score, totalQuestions, onPlayAgain }) => {
  const percentage = (score / totalQuestions) * 100;

  const getMessage = () => {
    if (percentage >= 80) return "🎉 Excellent!";
    if (percentage >= 60) return "👏 Good job!";
    return "💪 Keep practicing!";
  };

  return (
    <div className="result-container">
      <div className="result-card">
        <div>
          <div className="result-icon-wrapper">
            <Globe className="result-icon" />
          </div>
          <h1 className="result-title">Quiz Complete!</h1>
          <p className="result-subtitle">Here's how you did</p>
        </div>

        <div>
          <div className="result-score">
            {score}/{totalQuestions}
          </div>
          <div className="result-message">{getMessage()}</div>
        </div>

        <button onClick={onPlayAgain} className="play-again-btn">
          <RotateCcw className="play-again-icon" />
          Play Again
        </button>
      </div>
    </div>
  );
};

export default QuizResult;
