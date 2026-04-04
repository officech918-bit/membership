import { Link, useLocation } from "react-router-dom";
import { Shield } from "lucide-react";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg member-gradient flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground tracking-tight">
              Member <span className="text-primary-light">IPR</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            {location.pathname !== "/login" && (
              <Link to="/login" className="member-btn-secondary text-sm !py-2 !px-4">
                Sign In
              </Link>
            )}
            {location.pathname !== "/register" && (
              <Link to="/register" className="member-btn-primary text-sm !py-2 !px-4">
                Get Started
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
