export interface Asset {
  id: string;
  name: string;
  type: string;
  serial_number: string;
  brand: string;
  model: string;
  purchase_date: string;
  warranty_end: string;
  status: 'Actif' | 'En panne' | 'En maintenance' | 'Retiré';
  location: string;
  assigned_to: string;
  value: number;
}

export interface TelecomLine {
  id: string;
  number: string;
  provider: 'IAM' | 'INWI' | 'Orange';
  type: 'Mobile' | 'Fixe' | 'Internet' | 'Data';
  assigned_to: string;
  department: string;
  monthly_cost: number;
  contract_start: string;
  contract_end: string;
  status: 'Actif' | 'Suspendu' | 'Résilié';
}

export interface Purchase {
  id: string;
  description: string;
  category: string;
  supplier: string;
  amount: number;
  currency: 'MAD';
  purchase_date: string;
  status: 'En attente' | 'Approuvé' | 'Livré' | 'Facturé';
  budget_line: string;
  requester: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  priority: 'Basse' | 'Moyenne' | 'Haute' | 'Critique';
  status: 'Ouvert' | 'En cours' | 'En attente' | 'Résolu' | 'Fermé';
  category: string;
  requester: string;
  assigned_to: string;
  created_at: string;
  updated_at: string;
  resolution_time?: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'Planifié' | 'En cours' | 'En pause' | 'Terminé' | 'Annulé';
  start_date: string;
  end_date: string;
  budget: number;
  spent: number;
  progress: number;
  manager: string;
  priority: 'Basse' | 'Moyenne' | 'Haute';
  risk_level: 'Faible' | 'Moyen' | 'Élevé';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  project_id: string;
  assigned_to: string;
  status: 'À faire' | 'En cours' | 'En révision' | 'Terminé';
  priority: 'Basse' | 'Moyenne' | 'Haute';
  start_date: string;
  due_date: string;
  completion_date?: string;
  estimated_hours: number;
  actual_hours?: number;
}

export interface Alert {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  domain: 'Parc' | 'Télécom' | 'Achats' | 'Projets' | 'Support';
  created_at: string;
  read: boolean;
}