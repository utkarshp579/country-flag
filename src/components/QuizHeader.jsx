import { Globe } from "lucide-react";

const QuizHeader = ({ currentQuestion, totalQuestions, score }) => {
  return (
    <div className="quiz-header">
      <div className="header-title">
        <Globe className="header-icon" />
        <h1 className="header-text">Country Quiz</h1>
      </div>
      <div className="header-info">
        <span>
          Question {currentQuestion + 1} of {totalQuestions}
        </span>
        <span>
          Score: {score}/{totalQuestions}
        </span>
      </div>
    </div>
  );
};

export default QuizHeader;
