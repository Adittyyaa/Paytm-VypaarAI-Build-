import { AppProvider, useApp } from './context/AppContext';
import { Dashboard } from './pages/Dashboard';
import { Transactions } from './pages/Transactions';
import { Assistant } from './pages/Assistant';
import { Pulse } from './pages/Pulse';
import { Forecast } from './pages/Forecast';
import { Voice } from './pages/Voice';
import { Simulator } from './pages/Simulator';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';

const AppContent = () => {
  const { currentPage } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'transactions':
        return <Transactions />;
      case 'assistant':
        return <Assistant />;
      case 'pulse':
        return <Pulse />;
      case 'forecast':
        return <Forecast />;
      case 'voice':
        return <Voice />;
      case 'simulator':
        return <Simulator />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return renderPage();
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
