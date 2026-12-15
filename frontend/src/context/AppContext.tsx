import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { DateRange } from '../types';

interface AppContextType {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  dateRange: DateRange;
  setDateRange: (range: DateRange) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [dateRange, setDateRange] = useState<DateRange>('30d');

  useEffect(() => {
    // Dark mode is the only supported theme
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <AppContext.Provider value={{ currentPage, setCurrentPage, dateRange, setDateRange }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
