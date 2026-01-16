const QuizFooter = ({
  currentQuestion,
  totalQuestions,
  allAnswered,
  onPrevious,
  onNext,
  onFinish,
}) => {
  return (
    <div className="footer-nav">
      <button
        onClick={onPrevious}
        disabled={currentQuestion === 0}
        className="prev-btn"
      >
        Previous
      </button>

      {allAnswered ? (
        <button onClick={onFinish} className="finish-btn">
          Finish Quiz
        </button>
      ) : (
        <button
          onClick={onNext}
          disabled={currentQuestion === totalQuestions - 1}
          className="next-btn"
        >
          Next
        </button>
      )}
    </div>
  );
};

export default QuizFooter;
