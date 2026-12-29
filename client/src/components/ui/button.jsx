import React from 'react';

export const Button = ({ children, className = '', onClick, type = 'button', ...props }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-gray-300 w-full rounded-2xl p-2 text-white ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
