import React from 'react';
import {
  LayoutDashboard,
  Receipt,
  MessageSquare,
  Zap,
  TrendingUp,
  Mic,
  Calculator,
  FileText,
  Settings,
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
  { id: 'transactions', label: 'Transactions', icon: <Receipt size={20} />, path: '/transactions' },
  { id: 'assistant', label: 'AI Business Assistant', icon: <MessageSquare size={20} />, path: '/assistant' },
  { id: 'pulse', label: 'Vyapaar Pulse', icon: <Zap size={20} />, path: '/pulse' },
  { id: 'forecast', label: 'Sales Forecast', icon: <TrendingUp size={20} />, path: '/forecast' },
  { id: 'voice', label: 'Voice Vyapaar', icon: <Mic size={20} />, path: '/voice' },
  { id: 'simulator', label: 'What-If Simulator', icon: <Calculator size={20} />, path: '/simulator' },
  { id: 'reports', label: 'Reports', icon: <FileText size={20} />, path: '/reports' },
  { id: 'settings', label: 'Settings', icon: <Settings size={20} />, path: '/settings' },
];

interface SidebarProps {
  activeItem: string;
  onNavigate: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeItem, onNavigate }) => {
  return (
    <aside className="w-64 bg-paytm-navy text-white h-screen fixed left-0 top-0 flex flex-col overflow-y-auto">
      {/* Logo */}
      <div className="p-6 border-b border-white/10 flex-shrink-0">
        <div>
          <h1 className="text-xl font-bold">Paytm Vyapaar AI</h1>
          <p className="text-sm text-white/70 mt-1">Business Intelligence</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 scrollbar-hide">
        <ul className="space-y-1 px-3">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors text-sm ${
                  activeItem === item.id
                    ? 'bg-paytm-blue text-white'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white/10 flex-shrink-0">
        <div className="text-xs text-white/50 text-center">
          Demo Version • Sample Data
        </div>
      </div>
    </aside>
  );
};
