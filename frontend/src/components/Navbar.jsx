import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-40 backdrop-blur-md bg-void/70 border-b border-line">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-xl font-bold tracking-tight">
          Bio<span className="text-mint">Twin</span>
        </Link>

        <div className="flex items-center gap-6 font-body text-sm">
          {user ? (
            <>
              <Link to="/dashboard" className="text-muted hover:text-ink transition-colors">
                Dashboard
              </Link>
              <Link to="/twin" className="text-muted hover:text-ink transition-colors">
                Digital Twin
              </Link>
              <span className="text-muted hidden sm:inline">Hi, {user.name.split(" ")[0]}</span>
              <button
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
                className="btn-ghost !px-4 !py-2"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-muted hover:text-ink transition-colors">
                Log in
              </Link>
              <Link to="/register" className="btn-primary !px-4 !py-2">
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
