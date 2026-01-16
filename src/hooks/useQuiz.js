import { useState, useEffect } from "react";

const useQuiz = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const generateOptions = (countries, type, correctAnswer) => {
    const options = [correctAnswer];
    const usedOptions = new Set([correctAnswer]);

    while (options.length < 4) {
      const randomCountry =
        countries[Math.floor(Math.random() * countries.length)];
      let option;

      if (type === "capital") {
        option = randomCountry.capital?.[0];
      } else if (type === "name") {
        option = randomCountry.name.common;
      } else if (type === "region") {
        option = randomCountry.region;
      }

      if (option && !usedOptions.has(option) && option !== "N/A") {
        options.push(option);
        usedOptions.add(option);
      }
    }

    return options;
  };

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,capital,region,flags"
      );

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const countries = await response.json();

      if (!Array.isArray(countries)) {
        throw new Error("Invalid API response");
      }

      const shuffled = [...countries]
        .sort(() => 0.5 - Math.random())
        .slice(0, 10);

      const quizQuestions = shuffled.map((country, index) => {
        const questionType = index % 3;
        let question, correctAnswer, options;

        if (questionType === 0) {
          question = `What is the capital of ${country.name.common}?`;
          correctAnswer = country.capital?.[0] || "N/A";
          options = generateOptions(countries, "capital", correctAnswer);
        } else if (questionType === 1) {
          question = `Which country has this flag?`;
          correctAnswer = country.name.common;
          options = generateOptions(countries, "name", correctAnswer);
        } else {
          question = `What region is ${country.name.common} in?`;
          correctAnswer = country.region;
          options = generateOptions(countries, "region", correctAnswer);
        }

        return {
          question,
          correctAnswer,
          options: options.sort(() => 0.5 - Math.random()),
          flag: country.flags.svg,
          showFlag: questionType === 1,
        };
      });

      setQuestions(quizQuestions);
      setUserAnswers(new Array(quizQuestions.length).fill(null));
      setLoading(false);
    } catch (error) {
      console.error("Error fetching questions:", error);
      setLoading(false);
    }
  };

  const handleAnswer = (answer) => {
    if (userAnswers[currentQuestion] !== null) return;

    const newAnswers = [...userAnswers];
    newAnswers[currentQuestion] = answer;
    setUserAnswers(newAnswers);
    setSelectedAnswer(answer);
  };

  const handleNavigate = (index) => {
    setCurrentQuestion(index);
    setSelectedAnswer(userAnswers[index]);
  };

  const handleFinishQuiz = () => {
    setShowResult(true);
  };

  const handlePlayAgain = () => {
    setShowResult(false);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    fetchQuestions();
  };

  const calculateScore = () => {
    return userAnswers.filter(
      (answer, index) => answer === questions[index]?.correctAnswer
    ).length;
  };

  const currentQ = questions[currentQuestion];
  const isAnswered = userAnswers[currentQuestion] !== null;
  const allAnswered = userAnswers.every((answer) => answer !== null);

  return {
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
  };
};

export default useQuiz;
