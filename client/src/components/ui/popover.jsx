import React, { createContext, useContext, useState } from 'react';

const PopoverContext = createContext(null);

export const usePopover = () => {
  const context = useContext(PopoverContext);
  if (!context) {
    throw new Error('usePopover must be used within a PopoverProvider');
  }
  return context;
};

export const PopoverProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  return (
    <PopoverContext.Provider value={{ open, setOpen }}>
      {children}
    </PopoverContext.Provider>
  );
};

export const Popover = ({ children, ...props }) => {
  return <div {...props}>{children}</div>;
};

export const PopoverTrigger = ({ children, ...props }) => {
  return <span {...props}>{children}</span>;
};

export const PopoverContent = ({ children, className = '', ...props }) => {
  return (
    <div className={`bg-white rounded-lg border shadow-lg p-4 ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Popover;
