
import React from "react";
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
        <nav className="sticky top-0 z-30 flex flex-wrap justify-between items-center gap-4 px-6 md:px-8 py-4 bg-slate-950/95 backdrop-blur-md text-white shadow-lg border-b border-slate-800/80">

            <Link to="/">
                <h1 className="text-xl md:text-2xl font-bold tracking-tight bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-transparent hover:opacity-90 transition">
                    Student Management System
                </h1>
            </Link>

            <div className="flex items-center gap-2 sm:gap-3">

                <Link to="/" className="px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors">
                    Dashboard
                </Link>

                <Link to="/about" className="px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors">
                    About
                </Link>

                <Link to="/help" className="px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors">
                    Help
                </Link>

                <button
                    onClick={handleLogout}
                    className="ml-1 px-4 py-2 bg-rose-600 hover:bg-rose-500 active:scale-[0.98] text-white text-sm rounded-xl font-semibold shadow-sm shadow-rose-600/25 transition-all cursor-pointer"
                >
                    Logout
                </button>

            </div>
        </nav>
    );
}

export default Navbar;
