import React, { createContext, useContext, useState } from 'react';

const DialogContext = createContext(null);

export const useDialog = () => {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error('useDialog must be used within a DialogProvider');
  }
  return context;
};

export const DialogProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  return (
    <DialogContext.Provider value={{ open, setOpen }}>
      {children}
    </DialogContext.Provider>
  );
};

export const Dialog = ({ open, children, onOpenChange, ...props }) => {
  const [isOpen, setIsOpen] = useState(!!open);
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center ${isOpen ? '' : 'hidden'}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const DialogContent = ({ children, className = '', ...props }) => {
  return (
    <div className={`bg-white rounded-lg p-6 max-w-md w-full mx-auto ${className}`} {...props}>
      {children}
    </div>
  );
};

export const DialogFooter = ({ children, className = '', ...props }) => {
  return (
    <div className={`mt-4 flex justify-end gap-2 ${className}`} {...props}>
      {children}
    </div>
  );
};

export const DialogTrigger = ({ children, ...props }) => {
  return <span {...props}>{children}</span>;
};

export default Dialog;
