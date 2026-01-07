import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
      <h1 className="text-6xl font-bold text-purple-600">404</h1>
      <p className="text-lg text-gray-700 mt-2">
        Oops! Page not found
      </p>
      <p className="text-sm text-gray-500 mt-1 mb-6">
        The page you are looking for doesn’t exist.
      </p>

      <Link
        to="/home"
        className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default NotFound;
