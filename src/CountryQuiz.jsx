import useQuiz from "./hooks/useQuiz";
import {
  Loading,
  QuizResult,
  QuizHeader,
  QuestionNavigation,
  QuestionCard,
  QuizFooter,
} from "./components";
import "./CountryQuiz.css";

const CountryQuiz = () => {
  const {
    questions,
    currentQuestion,
    userAnswers,
    selectedAnswer,
    showResult,
    loading,
    currentQ,
    isAnswered,
    allAnswered,
    handleAnswer,
    handleNavigate,
    handleFinishQuiz,
    handlePlayAgain,
    calculateScore,
  } = useQuiz();

  if (loading) {
    return <Loading message="Loading quiz questions..." />;
  }

  if (showResult) {
    return (
      <QuizResult
        score={calculateScore()}
        totalQuestions={questions.length}
        onPlayAgain={handlePlayAgain}
      />
    );
  }

  if (!currentQ) {
    return <Loading message="Loading questions..." />;
  }

  return (
    <div className="quiz-container">
      <div className="quiz-wrapper">
        <div className="quiz-card">
          <QuizHeader
            currentQuestion={currentQuestion}
            totalQuestions={questions.length}
            score={calculateScore()}
          />

          <QuestionNavigation
            questions={questions}
            currentQuestion={currentQuestion}
            userAnswers={userAnswers}
            onNavigate={handleNavigate}
          />

          <QuestionCard
            question={currentQ}
            selectedAnswer={selectedAnswer}
            isAnswered={isAnswered}
            onAnswer={handleAnswer}
          />

          <QuizFooter
            currentQuestion={currentQuestion}
            totalQuestions={questions.length}
            allAnswered={allAnswered}
            onPrevious={() => handleNavigate(Math.max(0, currentQuestion - 1))}
            onNext={() =>
              handleNavigate(
                Math.min(questions.length - 1, currentQuestion + 1)
              )
            }
            onFinish={handleFinishQuiz}
          />
        </div>
      </div>
    </div>
  );
};

export default CountryQuiz;
