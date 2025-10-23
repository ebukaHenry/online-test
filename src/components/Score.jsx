import { useLocation, useNavigate } from "react-router-dom";

function Score() {
    const {state} = useLocation();
    const navigate = useNavigate();
    const {score, total} = state || {};

    const message = 
    score >= 80 ? "🎉 Bravo" :
    score >=50 ? "👍 Good try" :
    "😅 You can always try again!";

    return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center w-[90%] md:w-[400px]">
        <h1 className="text-2xl font-bold text-blue-600 mb-4">Test Completed!</h1>

        <div className="border-4 border-indigo-500 rounded-xl p-4 mb-6">
        <p className="text-lg font-semibold text-gray-700 mb-2">
            Your Score: <span className="text-blue-600 mb-2">{score}%</span>
        </p>
        <p className="text-md text-gray-500 mb-6">{message}</p>
        </div>
        <button
        onClick={() => navigate("/exam-page")}
        className="bg-black hover:bg-grey-500 text-white m-2 px-6 py-2 rounded-md">
            Retry
        </button>
        <button
          onClick={() => navigate("/")}
          className="bg-red-500 hover:bg-red-600 text-white m-2 px-6 py-2 rounded-md"
        >
          Close
        </button>
        <p className="text-blue-600 dark:text-sky-40 font-normal">Thank you for participating</p>
      </div>
    </div>
  );
    
}

export default Score;