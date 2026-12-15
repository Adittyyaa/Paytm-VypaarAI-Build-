import React from 'react';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';
import { useApp } from '../../context/AppContext';

interface MainLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, title, subtitle }) => {
  const { currentPage, setCurrentPage, dateRange, setDateRange } = useApp();

  return (
    <div className="min-h-screen bg-paytm-light-bg dark:bg-dark-bg">
      <Sidebar activeItem={currentPage} onNavigate={setCurrentPage} />
      <TopNav
        title={title}
        subtitle={subtitle}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
      />
      <main className="ml-64 mt-16 p-4 md:p-6 max-w-[calc(100vw-16rem)]">
        {children}
      </main>
    </div>
  );
};
