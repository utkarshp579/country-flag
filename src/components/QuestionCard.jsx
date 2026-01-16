import { CheckCircle, XCircle } from "lucide-react";

const QuestionCard = ({ question, selectedAnswer, isAnswered, onAnswer }) => {
  const getOptionClass = (option) => {
    const isCorrect = option === question.correctAnswer;
    const isSelected = selectedAnswer === option;

    let buttonClass = "option-btn ";

    if (isAnswered) {
      if (isCorrect) {
        buttonClass += "option-btn-correct";
      } else if (isSelected && !isCorrect) {
        buttonClass += "option-btn-incorrect";
      } else {
        buttonClass += "option-btn-disabled";
      }
    }

    return buttonClass;
  };

  return (
    <div className="question-section">
      {question.showFlag && (
        <div className="flag-container">
          <img src={question.flag} alt="Country flag" className="flag-image" />
        </div>
      )}

      <h2 className="question-text">{question.question}</h2>

      <div className="options-container">
        {question.options.map((option, index) => {
          const isCorrect = option === question.correctAnswer;
          const isSelected = selectedAnswer === option;

          return (
            <button
              key={index}
              onClick={() => onAnswer(option)}
              disabled={isAnswered}
              className={getOptionClass(option)}
            >
              <div className="option-content">
                <span>{option}</span>
                {isAnswered && isCorrect && (
                  <CheckCircle className="check-icon" />
                )}
                {isAnswered && isSelected && !isCorrect && (
                  <XCircle className="x-icon" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionCard;
