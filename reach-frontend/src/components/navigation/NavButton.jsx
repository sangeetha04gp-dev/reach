import { Link } from 'react-router-dom';

export const NavButton = ({ label, href, variant = "ghost", isActive = false }) => {
  const isPrimary = variant === "primary";

  return (
    <Link
      to={href}
      className={`relative px-6 py-2 text-[11px] font-bold uppercase tracking-[0.3em] transition-all duration-500 group
      ${isPrimary
          ? "bg-[#FF007A] text-white rounded-full hover:bg-[#00D1FF] hover:text-black shadow-lg shadow-pink-500/20"
          : isActive
            ? "text-[#00D1FF]"
            : "text-black hover:text-[#00D1FF]"}`}
    >
      {label}

      {/* The Interaction: Blue Underline for Ghost links */}
      {!isPrimary && (
        <span className={`absolute bottom-0 left-6 right-6 h-[2px] bg-[#00D1FF] origin-left transition-transform duration-500 group-hover:scale-x-100 ${isActive ? 'scale-x-100' : 'scale-x-0'
          }`} />
      )}
    </Link>
  );
};