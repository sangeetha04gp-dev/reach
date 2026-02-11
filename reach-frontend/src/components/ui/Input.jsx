import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export const ReachInput = ({ label, rightLabel, type, onRightLabelClick, error, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isPasswordField = type === 'password';
  const inputType = isPasswordField && showPassword ? 'text' : type;

  return (
    <div className="w-full">
      <div className="flex justify-between mb-2 px-1">
        {/* THE WAKEUP LABEL */}
        <label className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 ease-out ${error ? 'text-red-500' :
            isFocused
              ? 'text-[#FF3399] translate-x-1'
              : 'text-slate-500'
          }`}>
          {label}
        </label>

        {rightLabel && (
          <button
            type="button"
            onClick={onRightLabelClick}
            className="text-[9px] font-black uppercase tracking-[0.15em] text-[#FF3399] hover:text-[#33E0FF] transition-colors"
          >
            {rightLabel}
          </button>
        )}
      </div>

      <div className="relative group">
        <input
          {...props}
          type={inputType}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`w-full bg-[#F8FAFC] border rounded-2xl py-3.5 px-6 transition-all duration-500 outline-none text-slate-900 font-semibold placeholder:text-slate-300 ${error
              ? 'border-red-500 bg-red-50/30'
              : isFocused
                ? 'bg-white shadow-[0_15px_30px_-10px_rgba(51,224,255,0.15)] border-[#33E0FF]/30 ring-4 ring-[#33E0FF]/5'
                : 'border-transparent hover:bg-slate-100/50'
            } ${isPasswordField ? 'pr-14' : ''}`}
        />

        {isPasswordField && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className={`absolute right-5 top-1/2 -translate-y-1/2 transition-all duration-300 p-1.5 rounded-xl ${showPassword ? 'text-[#FF3399] bg-pink-50' : 'text-slate-300 hover:text-slate-600'
              }`}
          >
            {showPassword ? (
              <EyeOff size={16} strokeWidth={2.5} />
            ) : (
              <Eye size={16} strokeWidth={2.5} />
            )}
          </button>
        )}
      </div>
      {error && (
        <p className="mt-2 ml-1 text-[9px] font-bold text-red-500 uppercase tracking-widest animate-in fade-in slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
};