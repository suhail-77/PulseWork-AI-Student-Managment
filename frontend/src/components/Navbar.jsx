
import { Link, useNavigate } from "react-router-dom";
import { logoutStudent } from "../services/StudentApi";

function Navbar({ onLogout }) {

    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logoutStudent();

            onLogout();

            navigate("/login", { replace: true });

        } catch (error) {
            console.error("Logout failed:", error);
            alert("Unable to logout. Please try again.");
        }
    };

    return (
        <nav className="flex flex-wrap justify-between items-center gap-4 px-8 py-5 bg-gradient-to-r from-slate-950 via-gray-900 to-slate-800 text-white shadow-xl border-b border-gray-700">

            <Link to="/">
                <h1 className="text-2xl font-extrabold tracking-wide hover:text-blue-400">
                    Student Management System
                </h1>
            </Link>

            <div className="flex items-center gap-4">

                <Link to="/" className="px-4 py-2 hover:bg-blue-500 rounded-lg">
                    Dashboard
                </Link>

                <Link to="/about" className="px-4 py-2 hover:bg-blue-500 rounded-lg">
                    About
                </Link>

                <Link to="/help" className="px-4 py-2 hover:bg-blue-500 rounded-lg">
                    Help
                </Link>

                <button
                    onClick={handleLogout}
                    className="px-5 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-semibold"
                >
                    Logout
                </button>

            </div>
        </nav>
    );
}

export default Navbar;
