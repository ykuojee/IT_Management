import React, { useState, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { AssetManagement } from './components/AssetManagement';
import { TelecomManagement } from './components/TelecomManagement';
import { PurchaseManagement } from './components/PurchaseManagement';
import { ServiceDesk } from './components/ServiceDesk';
import { ProjectManagement } from './components/ProjectManagement';
import { TaskManagement } from './components/TaskManagement';
import { Reports } from './components/Reports';
import { 
  mockAssets, 
  mockTelecomLines, 
  mockPurchases, 
  mockTickets, 
  mockProjects, 
  mockTasks, 
  mockAlerts 
} from './data/mockData';
import { Asset, TelecomLine, Purchase, Ticket, Project, Task, Alert } from './types';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [assets, setAssets] = useState<Asset[]>(mockAssets);
  const [telecomLines, setTelecomLines] = useState<TelecomLine[]>(mockTelecomLines);
  const [purchases, setPurchases] = useState<Purchase[]>(mockPurchases);
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);

  // Asset management functions
  const handleAddAsset = (assetData: Omit<Asset, 'id'>) => {
    const newAsset: Asset = {
      ...assetData,
      id: Math.random().toString(36).substr(2, 9)
    };
    setAssets(prev => [...prev, newAsset]);
    toast.success('Équipement ajouté avec succès');
  };

  const handleUpdateAsset = (id: string, updates: Partial<Asset>) => {
    setAssets(prev => prev.map(asset => 
      asset.id === id ? { ...asset, ...updates } : asset
    ));
    toast.success('Équipement mis à jour');
  };

  const handleDeleteAsset = (id: string) => {
    setAssets(prev => prev.filter(asset => asset.id !== id));
    toast.success('Équipement supprimé');
  };

  // Telecom management functions
  const handleAddTelecomLine = (lineData: Omit<TelecomLine, 'id'>) => {
    const newLine: TelecomLine = {
      ...lineData,
      id: Math.random().toString(36).substr(2, 9)
    };
    setTelecomLines(prev => [...prev, newLine]);
    toast.success('Ligne télécom ajoutée avec succès');
  };

  const handleUpdateTelecomLine = (id: string, updates: Partial<TelecomLine>) => {
    setTelecomLines(prev => prev.map(line => 
      line.id === id ? { ...line, ...updates } : line
    ));
    toast.success('Ligne télécom mise à jour');
  };

  const handleDeleteTelecomLine = (id: string) => {
    setTelecomLines(prev => prev.filter(line => line.id !== id));
    toast.success('Ligne télécom supprimée');
  };

  // Purchase management functions
  const handleAddPurchase = (purchaseData: Omit<Purchase, 'id'>) => {
    const newPurchase: Purchase = {
      ...purchaseData,
      id: Math.random().toString(36).substr(2, 9)
    };
    setPurchases(prev => [...prev, newPurchase]);
    toast.success('Achat ajouté avec succès');
  };

  // Ticket management functions
  const handleAddTicket = (ticketData: Omit<Ticket, 'id'>) => {
    const newTicket: Ticket = {
      ...ticketData,
      id: Math.random().toString(36).substr(2, 9)
    };
    setTickets(prev => [...prev, newTicket]);
    toast.success('Ticket créé avec succès');
  };

  const handleUpdateTicket = (id: string, updates: Partial<Ticket>) => {
    setTickets(prev => prev.map(ticket => 
      ticket.id === id ? { ...ticket, ...updates, updated_at: new Date().toISOString() } : ticket
    ));
    toast.success('Ticket mis à jour');
  };

  // Project management functions
  const handleAddProject = (projectData: Omit<Project, 'id'>) => {
    const newProject: Project = {
      ...projectData,
      id: Math.random().toString(36).substr(2, 9)
    };
    setProjects(prev => [...prev, newProject]);
    toast.success('Projet créé avec succès');
  };

  const handleUpdateProject = (id: string, updates: Partial<Project>) => {
    setProjects(prev => prev.map(project => 
      project.id === id ? { ...project, ...updates } : project
    ));
    toast.success('Projet mis à jour');
  };

  // Task management functions
  const handleAddTask = (taskData: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...taskData,
      id: Math.random().toString(36).substr(2, 9)
    };
    setTasks(prev => [...prev, newTask]);
    toast.success('Tâche créée avec succès');
  };

  const handleUpdateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, ...updates } : task
    ));
    toast.success('Tâche mise à jour');
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'assets':
        return (
          <AssetManagement 
            assets={assets}
            onAddAsset={handleAddAsset}
            onUpdateAsset={handleUpdateAsset}
            onDeleteAsset={handleDeleteAsset}
          />
        );
      case 'telecom':
        return (
          <TelecomManagement 
            lines={telecomLines}
            onAddLine={handleAddTelecomLine}
            onUpdateLine={handleUpdateTelecomLine}
            onDeleteLine={handleDeleteTelecomLine}
          />
        );
      case 'purchases':
        return (
          <PurchaseManagement 
            purchases={purchases}
            onAddPurchase={handleAddPurchase}
          />
        );
      case 'support':
        return (
          <ServiceDesk 
            tickets={tickets}
            onAddTicket={handleAddTicket}
            onUpdateTicket={handleUpdateTicket}
          />
        );
      case 'projects':
        return (
          <ProjectManagement 
            projects={projects}
            onAddProject={handleAddProject}
            onUpdateProject={handleUpdateProject}
          />
        );
      case 'tasks':
        return (
          <TaskManagement 
            tasks={tasks}
            onAddTask={handleAddTask}
            onUpdateTask={handleUpdateTask}
          />
        );
      case 'reports':
        return <Reports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
      
      <Layout 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        alerts={alerts}
      >
        {renderActiveTab()}
      </Layout>
    </div>
  );
}

export default App;