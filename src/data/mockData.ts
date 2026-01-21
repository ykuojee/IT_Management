import { Asset, TelecomLine, Purchase, Ticket, Project, Task, Alert } from '../types';

export const mockAssets: Asset[] = [
  {
    id: '1',
    name: 'PC Bureau Direction',
    type: 'Ordinateur',
    serial_number: 'PC001',
    brand: 'Dell',
    model: 'OptiPlex 7090',
    purchase_date: '2023-01-15',
    warranty_end: '2026-01-15',
    status: 'Actif',
    location: 'Bureau Direction',
    assigned_to: 'Ahmed Benali',
    value: 8500
  },
  {
    id: '2',
    name: 'Serveur Principal',
    type: 'Serveur',
    serial_number: 'SRV001',
    brand: 'HP',
    model: 'ProLiant DL380',
    purchase_date: '2022-06-10',
    warranty_end: '2025-06-10',
    status: 'Actif',
    location: 'Salle serveur',
    assigned_to: 'Système',
    value: 45000
  }
];

export const mockTelecomLines: TelecomLine[] = [
  {
    id: '1',
    number: '+212 6 12 34 56 78',
    provider: 'IAM',
    type: 'Mobile',
    assigned_to: 'Fatima Zahra',
    department: 'Direction',
    monthly_cost: 150,
    contract_start: '2023-01-01',
    contract_end: '2024-12-31',
    status: 'Actif'
  },
  {
    id: '2',
    number: '+212 5 37 12 34 56',
    provider: 'INWI',
    type: 'Fixe',
    assigned_to: 'Service Commercial',
    department: 'Commercial',
    monthly_cost: 200,
    contract_start: '2023-06-01',
    contract_end: '2025-05-31',
    status: 'Actif'
  }
];

export const mockPurchases: Purchase[] = [
  {
    id: '1',
    description: 'Ordinateurs portables équipe développement',
    category: 'Matériel informatique',
    supplier: 'SEDD Informatique',
    amount: 25000,
    currency: 'MAD',
    purchase_date: '2024-02-15',
    status: 'Livré',
    budget_line: 'Équipements IT',
    requester: 'Youssef Alami'
  },
  {
    id: '2',
    description: 'Licences Microsoft Office 365',
    category: 'Logiciels',
    supplier: 'Microsoft Maroc',
    amount: 15000,
    currency: 'MAD',
    purchase_date: '2024-01-10',
    status: 'Facturé',
    budget_line: 'Licences',
    requester: 'Khadija Bennani'
  }
];

export const mockTickets: Ticket[] = [
  {
    id: '1',
    title: 'Problème de connexion réseau',
    description: 'Impossible de se connecter au réseau interne depuis le bureau 205',
    priority: 'Haute',
    status: 'En cours',
    category: 'Réseau',
    requester: 'Omar Tazi',
    assigned_to: 'Hassan Idrissi',
    created_at: '2024-12-15T09:00:00Z',
    updated_at: '2024-12-15T10:30:00Z'
  },
  {
    id: '2',
    title: 'Installation logiciel comptabilité',
    description: 'Demande d\'installation du logiciel Sage sur 5 postes',
    priority: 'Moyenne',
    status: 'Ouvert',
    category: 'Installation',
    requester: 'Aicha Benjelloun',
    assigned_to: 'Rachid Mouhib',
    created_at: '2024-12-14T14:00:00Z',
    updated_at: '2024-12-14T14:00:00Z'
  }
];

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Migration vers Windows 11',
    description: 'Migration de tous les postes de travail vers Windows 11',
    status: 'En cours',
    start_date: '2024-01-01',
    end_date: '2024-06-30',
    budget: 120000,
    spent: 85000,
    progress: 70,
    manager: 'Karim Bennani',
    priority: 'Haute',
    risk_level: 'Moyen'
  },
  {
    id: '2',
    name: 'Mise à niveau infrastructure réseau',
    description: 'Remplacement des équipements réseau obsolètes',
    status: 'Planifié',
    start_date: '2024-03-01',
    end_date: '2024-09-30',
    budget: 200000,
    spent: 0,
    progress: 0,
    manager: 'Nadia Alaoui',
    priority: 'Moyenne',
    risk_level: 'Faible'
  }
];

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Configuration serveur principal',
    description: 'Installation et configuration du nouveau serveur de base de données',
    project_id: '2',
    assigned_to: 'Mehdi Chakir',
    status: 'En cours',
    priority: 'Haute',
    start_date: '2024-12-10',
    due_date: '2024-12-20',
    estimated_hours: 16,
    actual_hours: 8
  },
  {
    id: '2',
    title: 'Formation utilisateurs',
    description: 'Formation des utilisateurs sur les nouvelles fonctionnalités',
    project_id: '1',
    assigned_to: 'Salma Berrada',
    status: 'À faire',
    priority: 'Moyenne',
    start_date: '2024-12-18',
    due_date: '2024-12-25',
    estimated_hours: 24
  }
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'warning',
    title: 'Garantie expirante',
    message: '3 équipements arrivent en fin de garantie ce mois',
    domain: 'Parc',
    created_at: '2024-12-15T08:00:00Z',
    read: false
  },
  {
    id: '2',
    type: 'error',
    title: 'Dépassement budget',
    message: 'Budget achats Q4 dépassé de 15%',
    domain: 'Achats',
    created_at: '2024-12-14T16:00:00Z',
    read: false
  },
  {
    id: '3',
    type: 'info',
    title: 'Contrat télécom',
    message: 'Renouvellement contrat INWI prévu en janvier',
    domain: 'Télécom',
    created_at: '2024-12-13T10:00:00Z',
    read: true
  }
];