import React, { useState } from 'react';
import { 
  Monitor, 
  Phone, 
  ShoppingCart, 
  HeadphonesIcon, 
  FolderOpen, 
  CheckSquare, 
  FileText, 
  Bell,
  Settings,
  LogOut,
  Menu,
  X
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
  alerts: Array<{
    id: string;
    type: 'info' | 'warning' | 'error' | 'success';
    title: string;
    message: string;
    domain: string;
    read: boolean;
  }>;
}

export function Layout({ children, activeTab, onTabChange, alerts }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const tabs = [
    { id: 'dashboard', name: 'Tableau de bord', icon: Monitor },
    { id: 'assets', name: 'Parc informatique', icon: Monitor },
    { id: 'telecom', name: 'Télécom IAM/INWI', icon: Phone },
    { id: 'purchases', name: 'Achats IT', icon: ShoppingCart },
    { id: 'support', name: 'Service Desk', icon: HeadphonesIcon },
    { id: 'projects', name: 'Projets SI', icon: FolderOpen },
    { id: 'tasks', name: 'Gestion des tâches', icon: CheckSquare },
    { id: 'reports', name: 'Rapports', icon: FileText }
  ];

  const unreadAlerts = alerts.filter(alert => !alert.read).length;

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error': return '🔴';
      case 'warning': return '🟡';
      case 'success': return '🟢';
      default: return '🔵';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-md hover:bg-gray-100"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
              <h1 className="text-xl font-bold text-gray-900">
                Système de Gestion IT
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  className="p-2 rounded-md hover:bg-gray-100 relative"
                >
                  <Bell className="h-5 w-5 text-gray-600" />
                  {unreadAlerts > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {unreadAlerts}
                    </span>
                  )}
                </button>

                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg border z-50">
                    <div className="p-4 border-b">
                      <h3 className="text-sm font-semibold text-gray-900">Notifications</h3>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {alerts.slice(0, 5).map((alert) => (
                        <div key={alert.id} className={`p-3 border-b ${!alert.read ? 'bg-blue-50' : ''}`}>
                          <div className="flex items-start space-x-3">
                            <span className="text-lg">{getAlertIcon(alert.type)}</span>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-gray-900">{alert.title}</p>
                                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                  {alert.domain}
                                </span>
                              </div>
                              <p className="text-sm text-gray-600">{alert.message}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button className="p-2 rounded-md hover:bg-gray-100">
                <Settings className="h-5 w-5 text-gray-600" />
              </button>
              <button className="p-2 rounded-md hover:bg-gray-100">
                <LogOut className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <nav className={`${
          mobileMenuOpen ? 'block' : 'hidden'
        } lg:block w-64 bg-white shadow-sm border-r min-h-screen`}>
          <div className="p-4">
            <div className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onTabChange(tab.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Main content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}