import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, useParams } from "react-router-dom";

function ExamPage() {
    const {token} = useContext(AuthContext);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  //const [questions, setQuestions] = useState([]);
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const { examId } = useParams();
  const [submit, setSubmit] = useState(false);


  const api = axios.create({
    baseURL:import.meta.env.VITE_API_URL,
  });
/*
  useEffect(() => {
    if(!token) return;
    const fetchExam = async () => {
       try {
        const res = await api.post("/exams");
        setQuestions(res.data);
       } catch (error) {
        console.error(err.response?.data?.message || "Error fetching exams.");
        setError("Error fetching exams");
       } 
    }
    fetchExam();
  });
  */

  
  const questions = [
    { id: 1, question: "This exam software was developed by?", options: ["Starboy", "Henrray", "Ebuka", "Juliet"], correct: "Ebuka" },
    { id: 2, question: "The developer is a native of?", options: ["Imo", "Calabar", "Lagos", "Anambra"], correct: "Imo" },
    { id: 3, question: "How many languages does the developer speak?", options: ["4", "1", "2", "0"], correct: "4" },
    { id: 4, question: "What's his favorite food?", options: ["Jollof", "Fufu", "Bread", "Chicken"], correct: "Jollof" },
    { id: 5, question: "What's his favorite sport?", options: ["Tennis", "Basketball", "MMA", "Football"], correct: "Football" },
  ];

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSelect = (option) => {
    setAnswers({
      ...answers,
      [questions[currentIndex].id]: option,
    });
  };

  const handleSubmit = () => {
    setSubmit(true);
    let score = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correct) score += 1;
    });
    const total = questions.length;
    const percentage = Math.round((score / total) * 100);
    setTimeout(() => {
        navigate("/score", { state: 
        { score: percentage, total },
    }, 2000);
    
    });

    /*
    const formattedAnswers = Object.entries(answers).map(([questionId, selectedOption]) => ({
      questionId: parseInt(questionId),
      selectedOption,
    }));
    try{
    axios.post("/exams/submit", {
    userId:user.id,
    examId:parseInt(examId),
    answers:formattedAnswers,
        });
        navigate("/score");
    } catch (err) {
      console.error("Submission error:", err);
      alert("Error submitting exam");
    }
  };
    */
  };

  const currentQuestion = questions[currentIndex];

  return (
    <div className="w-full bg-[url(http://www.transparenttextures.com/patterns/foggy-birds.png)] flex items-center justify-center h-screen">
        {error && <p>{error}</p>}
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-3xl">
        <h2 className="text-lg font-bold mb-4">
          Question {currentIndex + 1} of {questions.length}
        </h2>
        <p className="text-black-700 mb-4">{currentQuestion.question}</p>

        <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-2">
      {currentQuestion.options.map((option, i) => (
        <label
          key={i}
          className={`flex items-center  gap-2 outline:none cursor-pointer p-3 transition-all ${
            answers[currentQuestion.id] === option
              ? "text-black border-black-600"
              : "bg-gray-50 hover:bg-blue-50"
          }`}
        >
          <input
            type="radio"
            name={`question-${currentQuestion.id}`}
            checked={answers[currentQuestion.id] === option}
            onChange={() => handleSelect(option)}
            className="w-4 h-4 accent-black-600 cursor-pointer"
          />
          <span className="text-sm font-medium">{option}</span>
        </label>
      ))}
    </div>
        <div className="flex justify-between mt-6">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400 disabled:opacity-50"
          >
            Previous
          </button>

          {currentIndex === questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              disabled={submit}
              className={`px-4 py-2 text-white rounded-md transition ${
                submit
                ? "cursor-progress"
                : " bg-green-500  hover:bg-green-600"
              }`}
            >
              {submit ? "Submitting..." : "Submit"}
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-black-600"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ExamPage;
