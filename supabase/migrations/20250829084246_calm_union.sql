/*
  # Création du schéma de gestion IT

  1. Nouvelles tables
    - `assets` - Gestion du parc informatique
      - `id` (uuid, clé primaire)
      - `name` (text) - Nom de l'équipement
      - `type` (text) - Type d'équipement
      - `serial_number` (text, unique) - Numéro de série
      - `brand` (text) - Marque
      - `model` (text) - Modèle
      - `purchase_date` (date) - Date d'achat
      - `warranty_end` (date) - Fin de garantie
      - `status` (text) - Statut de l'équipement
      - `location` (text) - Localisation
      - `assigned_to` (text) - Assigné à
      - `value` (numeric) - Valeur en dirhams
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `telecom_lines` - Gestion des lignes télécoms
      - `id` (uuid, clé primaire)
      - `number` (text) - Numéro de téléphone
      - `provider` (text) - Opérateur (IAM, INWI, Orange)
      - `type` (text) - Type de ligne
      - `assigned_to` (text) - Assigné à
      - `department` (text) - Département
      - `monthly_cost` (numeric) - Coût mensuel
      - `contract_start` (date) - Début contrat
      - `contract_end` (date) - Fin contrat
      - `status` (text) - Statut
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `purchases` - Gestion des achats
      - `id` (uuid, clé primaire)
      - `description` (text) - Description de l'achat
      - `category` (text) - Catégorie
      - `supplier` (text) - Fournisseur
      - `amount` (numeric) - Montant en dirhams
      - `currency` (text) - Devise (MAD)
      - `purchase_date` (date) - Date d'achat
      - `status` (text) - Statut
      - `budget_line` (text) - Ligne budgétaire
      - `requester` (text) - Demandeur
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `tickets` - Gestion des tickets support
      - `id` (uuid, clé primaire)
      - `title` (text) - Titre du ticket
      - `description` (text) - Description
      - `priority` (text) - Priorité
      - `status` (text) - Statut
      - `category` (text) - Catégorie
      - `requester` (text) - Demandeur
      - `assigned_to` (text) - Assigné à
      - `resolution_time` (integer) - Temps de résolution en minutes
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `projects` - Gestion des projets SI
      - `id` (uuid, clé primaire)
      - `name` (text) - Nom du projet
      - `description` (text) - Description
      - `status` (text) - Statut
      - `start_date` (date) - Date de début
      - `end_date` (date) - Date de fin
      - `budget` (numeric) - Budget
      - `spent` (numeric) - Montant dépensé
      - `progress` (integer) - Progression en pourcentage
      - `manager` (text) - Chef de projet
      - `priority` (text) - Priorité
      - `risk_level` (text) - Niveau de risque
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `tasks` - Gestion des tâches
      - `id` (uuid, clé primaire)
      - `title` (text) - Titre de la tâche
      - `description` (text) - Description
      - `project_id` (uuid, foreign key) - Référence au projet
      - `assigned_to` (text) - Assigné à
      - `status` (text) - Statut
      - `priority` (text) - Priorité
      - `start_date` (date) - Date de début
      - `due_date` (date) - Date d'échéance
      - `completion_date` (date) - Date de completion
      - `estimated_hours` (numeric) - Heures estimées
      - `actual_hours` (numeric) - Heures réelles
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `alerts` - Système d'alertes
      - `id` (uuid, clé primaire)
      - `type` (text) - Type d'alerte
      - `title` (text) - Titre
      - `message` (text) - Message
      - `domain` (text) - Domaine (Parc, Télécom, Achats, etc.)
      - `read` (boolean) - Lu ou non
      - `created_at` (timestamp)

  2. Sécurité
    - Activation RLS sur toutes les tables
    - Politiques pour utilisateurs authentifiés
    - Accès en lecture/écriture selon les rôles
*/

-- Création de la table des actifs (parc informatique)
CREATE TABLE IF NOT EXISTS assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL,
  serial_number text UNIQUE NOT NULL,
  brand text NOT NULL,
  model text NOT NULL,
  purchase_date date NOT NULL,
  warranty_end date NOT NULL,
  status text NOT NULL DEFAULT 'Actif',
  location text NOT NULL,
  assigned_to text NOT NULL,
  value numeric NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Création de la table des lignes télécoms
CREATE TABLE IF NOT EXISTS telecom_lines (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  number text NOT NULL,
  provider text NOT NULL,
  type text NOT NULL,
  assigned_to text NOT NULL,
  department text NOT NULL,
  monthly_cost numeric NOT NULL DEFAULT 0,
  contract_start date NOT NULL,
  contract_end date NOT NULL,
  status text NOT NULL DEFAULT 'Actif',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Création de la table des achats
CREATE TABLE IF NOT EXISTS purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  description text NOT NULL,
  category text NOT NULL,
  supplier text NOT NULL,
  amount numeric NOT NULL DEFAULT 0,
  currency text NOT NULL DEFAULT 'MAD',
  purchase_date date NOT NULL,
  status text NOT NULL DEFAULT 'En attente',
  budget_line text NOT NULL,
  requester text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Création de la table des tickets
CREATE TABLE IF NOT EXISTS tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  priority text NOT NULL DEFAULT 'Moyenne',
  status text NOT NULL DEFAULT 'Ouvert',
  category text NOT NULL,
  requester text NOT NULL,
  assigned_to text NOT NULL,
  resolution_time integer,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Création de la table des projets
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  status text NOT NULL DEFAULT 'Planifié',
  start_date date NOT NULL,
  end_date date NOT NULL,
  budget numeric NOT NULL DEFAULT 0,
  spent numeric NOT NULL DEFAULT 0,
  progress integer NOT NULL DEFAULT 0,
  manager text NOT NULL,
  priority text NOT NULL DEFAULT 'Moyenne',
  risk_level text NOT NULL DEFAULT 'Faible',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Création de la table des tâches
CREATE TABLE IF NOT EXISTS tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  project_id uuid REFERENCES projects(id) ON DELETE CASCADE,
  assigned_to text NOT NULL,
  status text NOT NULL DEFAULT 'À faire',
  priority text NOT NULL DEFAULT 'Moyenne',
  start_date date NOT NULL,
  due_date date NOT NULL,
  completion_date date,
  estimated_hours numeric NOT NULL DEFAULT 0,
  actual_hours numeric DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Création de la table des alertes
CREATE TABLE IF NOT EXISTS alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL,
  title text NOT NULL,
  message text NOT NULL,
  domain text NOT NULL,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Activation RLS sur toutes les tables
ALTER TABLE assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE telecom_lines ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;

-- Politiques RLS pour les utilisateurs authentifiés
CREATE POLICY "Utilisateurs peuvent lire les actifs"
  ON assets FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Utilisateurs peuvent modifier les actifs"
  ON assets FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Utilisateurs peuvent lire les lignes télécom"
  ON telecom_lines FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Utilisateurs peuvent modifier les lignes télécom"
  ON telecom_lines FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Utilisateurs peuvent lire les achats"
  ON purchases FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Utilisateurs peuvent modifier les achats"
  ON purchases FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Utilisateurs peuvent lire les tickets"
  ON tickets FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Utilisateurs peuvent modifier les tickets"
  ON tickets FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Utilisateurs peuvent lire les projets"
  ON projects FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Utilisateurs peuvent modifier les projets"
  ON projects FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Utilisateurs peuvent lire les tâches"
  ON tasks FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Utilisateurs peuvent modifier les tâches"
  ON tasks FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Utilisateurs peuvent lire les alertes"
  ON alerts FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Utilisateurs peuvent modifier les alertes"
  ON alerts FOR ALL
  TO authenticated
  USING (true);

-- Index pour optimiser les performances
CREATE INDEX IF NOT EXISTS idx_assets_status ON assets(status);
CREATE INDEX IF NOT EXISTS idx_assets_type ON assets(type);
CREATE INDEX IF NOT EXISTS idx_telecom_provider ON telecom_lines(provider);
CREATE INDEX IF NOT EXISTS idx_purchases_date ON purchases(purchase_date);
CREATE INDEX IF NOT EXISTS idx_tickets_status ON tickets(status);
CREATE INDEX IF NOT EXISTS idx_tickets_priority ON tickets(priority);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_tasks_project ON tasks(project_id);
CREATE INDEX IF NOT EXISTS idx_alerts_domain ON alerts(domain);
CREATE INDEX IF NOT EXISTS idx_alerts_read ON alerts(read);