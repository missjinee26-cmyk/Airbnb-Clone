import React from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';

export const Calendar = ({ className = '', ...props }) => {
  return (
    <CalendarIcon className={`w-5 h-5 ${className}`} {...props} />
  );
};

export default Calendar;
