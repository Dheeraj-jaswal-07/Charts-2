import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  const handleLogOut = () => {
    localStorage.clear();
    navigate("/");
  };

  const handleCancel = () => {
    navigate(-1); // go back to previous page
  };

  return (
    <div className="min-h-screen relative z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 animate-fadeIn">

        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          Confirm Logout
        </h2>

        {/* Message */}
        <p className="text-sm text-gray-600 mb-6">
          Are you sure you want to log out?
        </p>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={handleLogOut}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
          >
            OK
          </button>

          <button
            onClick={handleCancel}
            className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100 transition"
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
};

export default Logout;
