import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-6">Welcome to My test React App</h1>
          <p className="text-lg text-gray-600 mb-8">Let's know how well you know this developer.Explore the test page by clicking below!</p>
          <Link
            to="/exam-page"
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Go to Test Page
          </Link>
        </div>
      );
    
}

export default Home;