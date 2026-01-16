const QuestionNavigation = ({
  questions,
  currentQuestion,
  userAnswers,
  onNavigate,
}) => {
  const getButtonClass = (index) => {
    let btnClass = "nav-btn ";
    if (currentQuestion === index) {
      btnClass += "nav-btn-current";
    } else if (userAnswers[index] !== null) {
      btnClass +=
        userAnswers[index] === questions[index].correctAnswer
          ? "nav-btn-correct"
          : "nav-btn-incorrect";
    } else {
      btnClass += "nav-btn-unanswered";
    }
    return btnClass;
  };

  return (
    <div className="nav-container">
      <div className="nav-buttons">
        {questions.map((_, index) => (
          <button
            key={index}
            onClick={() => onNavigate(index)}
            className={getButtonClass(index)}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionNavigation;
