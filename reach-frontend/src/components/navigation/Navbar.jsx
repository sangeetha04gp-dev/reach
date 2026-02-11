import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Brand } from './Brand';
import { NavButton } from './NavButton';
import { navConfig } from './NavConfig';
import { useAuth } from '../../context/AuthContext'; // <--- Import the hook

export const Navbar = () => {
  const { user, logout } = useAuth(); // <--- Get user state
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleDashboard = () => {
    if (user?.role === 'BRAND') {
      navigate('/brand-dashboard');
    } else {
      navigate('/creator-dashboard');
    }
  };

  const isHomeActive = location.pathname === '/';
  const isDashboardActive = location.pathname.includes('dashboard');

  return (
    <header className="fixed top-0 w-full z-[100]">
      <nav className="mt-6 mx-auto w-[95%] max-w-7xl h-16 px-10 flex items-center justify-between bg-white/60 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.05)] rounded-full">

        {/* Logo Section */}
        <Link to="/">
          <Brand logo="R" name="each" />
        </Link>

        {/* Center Links */}
        <div className="hidden lg:flex items-center gap-4">
          {navConfig.centerLinks.map((link) => (
            <NavButton
              key={link.label}
              {...link}
              isActive={location.pathname === link.href}
            />
          ))}
        </div>

        {/* Right Section - DYNAMIC LOGIC */}
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className={`text-[10px] font-bold uppercase tracking-[0.3em] transition-all hover:text-[#FF007A] ${isHomeActive ? 'text-[#FF007A]' : 'text-[#64748b]'
              }`}
          >
            Home
          </Link>

          {/* If User is Logged In: Show Dashboard & Logout */}
          {user ? (
            <>
              <button
                onClick={handleDashboard}
                className={`text-[10px] font-bold uppercase tracking-[0.3em] transition-all hover:text-[#FF007A] ${isDashboardActive ? 'text-[#33E0FF]' : 'text-slate-400'
                  }`}
              >
                Dashboard
              </button>
              <button
                onClick={handleLogout}
                className="px-6 py-2 text-[11px] font-bold uppercase tracking-[0.3em] transition-all duration-500 bg-[#FF007A] text-white rounded-full hover:bg-[#00D1FF] hover:text-black shadow-lg shadow-pink-500/20"
              >
                Logout
              </button>
            </>
          ) : (
            /* If User is Logged Out: Show Sign In */
            <NavButton
              {...navConfig.rightLinks[1]}
              variant="primary"
              isActive={location.pathname === navConfig.rightLinks[1].href}
            />
          )}
        </div>
      </nav>
    </header>
  );
};