import { motion } from 'framer-motion';

export const ReachButton = ({
  children,
  variant = 'primary',
  roleType,
  className = '',
  isInvalid = false,
  disabled = false,
  onClick,
  ...props
}) => {

  const gradients = {
    BRAND: "bg-gradient-to-r from-[#33E0FF] to-[#FF3399] text-white shadow-lg shadow-[#33E0FF]/20",
    USER: "bg-gradient-to-r from-[#33E0FF] to-[#FF3399] text-white shadow-lg shadow-[#33E0FF]/20",
    CREATOR: "bg-gradient-to-r from-[#FF3399] to-[#33E0FF] text-white shadow-lg shadow-[#FF3399]/20",
  };

  const variants = {
    primary: "bg-[#00D1FF] text-black",
    outline: "border border-slate-200 text-slate-600 hover:bg-slate-50",
  };

  const shake = {
    x: [0, -6, 6, -4, 4, 0],
  };

  const hasGradient = roleType && gradients[roleType];
  const useVariant = !hasGradient && !className.includes('bg-');

  const handleClick = (e) => {
    if (disabled || isInvalid) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  };

  return (
    <motion.button
      type="submit"
      onClick={handleClick}
      disabled={disabled}
      whileHover={
        disabled
          ? {}
          : { scale: 1.02, filter: 'brightness(1.1)' }
      }
      whileTap={
        isInvalid
          ? shake
          : disabled
            ? {}
            : { scale: 0.97 }
      }
      className={`
        w-full py-4 rounded-2xl font-black uppercase tracking-widest text-[11px]
        flex items-center justify-center gap-3 transition-all duration-500
        ${hasGradient ? gradients[roleType] : ''}
        ${useVariant ? variants[variant] : ''}
        ${isInvalid
          ? 'grayscale opacity-40 cursor-not-allowed border border-slate-200'
          : 'grayscale-0 opacity-100 ring-4 ring-offset-2 ring-[#FF007A]/10 shadow-[0_20px_50px_rgba(255,0,122,0.2)]'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.button>
  );
};
