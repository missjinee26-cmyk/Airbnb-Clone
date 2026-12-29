import React from 'react';

export const Input = ({ className = '', ...props }) => {
  return (
    <input
      className={`w-full rounded-2xl border border-gray-300 py-2 px-3 ${className}`}
      {...props}
    />
  );
};

export default Input;
