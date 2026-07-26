import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const PasswordInput = ({ leftIcon, className, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);

  // Default input styling if none is provided
  const defaultClassName =
    'w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all';
  const baseClassName = className || defaultClassName;

  // Ensure pr-12 (48px right padding) so text never overlaps the eye toggle or native browser autofill/password manager icons
  const inputClassName = `${baseClassName.replace(/\bpr-\d+\b/g, '').trim()} pr-12`;

  const togglePasswordVisibility = (e) => {
    e.preventDefault();
    setShowPassword((prev) => !prev);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setShowPassword((prev) => !prev);
    }
  };

  return (
    <div className="relative w-full">
      {leftIcon && (
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
          {leftIcon}
        </div>
      )}

      <input
        type={showPassword ? 'text' : 'password'}
        className={inputClassName}
        {...props}
      />

      <button
        type="button"
        onClick={togglePasswordVisibility}
        onKeyDown={handleKeyDown}
        className="absolute inset-y-0 right-0 z-10 flex items-center justify-center min-w-[44px] min-h-[44px] px-3 text-gray-400 hover:text-gray-600 hover:bg-gray-100/50 rounded-r-lg focus:outline-none focus:text-indigo-600 focus:bg-gray-50 transition-all cursor-pointer"
        aria-label={showPassword ? 'Hide password' : 'Show password'}
        title={showPassword ? 'Hide password' : 'Show password'}
      >
        {showPassword ? (
          <Eye size={18} className="text-gray-500 hover:text-gray-700 transition-colors" />
        ) : (
          <EyeOff size={18} className="text-gray-500 hover:text-gray-700 transition-colors" />
        )}
      </button>
    </div>
  );
};

export default PasswordInput;
