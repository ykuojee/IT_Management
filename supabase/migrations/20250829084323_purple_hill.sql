/*
  # Insertion des données d'exemple

  1. Données d'exemple pour toutes les tables
    - Actifs du parc informatique avec noms marocains
    - Lignes télécom IAM/INWI avec données réalistes
    - Achats IT avec montants en dirhams marocains
    - Tickets de support avec priorités et statuts
    - Projets SI avec budgets et progressions
    - Tâches assignées avec noms marocains
    - Alertes par domaine métier

  2. Données cohérentes
    - Références croisées entre tables
    - Montants et dates réalistes
    - Statuts variés pour démonstration
*/

-- Insertion des actifs (parc informatique)
INSERT INTO assets (name, type, serial_number, brand, model, purchase_date, warranty_end, status, location, assigned_to, value) VALUES
  ('PC Bureau Direction', 'Ordinateur', 'PC001', 'Dell', 'OptiPlex 7090', '2023-01-15', '2026-01-15', 'Actif', 'Bureau Direction', 'Ahmed Benali', 8500),
  ('Serveur Principal', 'Serveur', 'SRV001', 'HP', 'ProLiant DL380', '2022-06-10', '2025-06-10', 'Actif', 'Salle serveur', 'Système', 45000),
  ('PC Comptabilité', 'Ordinateur', 'PC002', 'Lenovo', 'ThinkCentre M720', '2023-03-20', '2026-03-20', 'Actif', 'Service Comptabilité', 'Fatima Zahra Alami', 7200),
  ('Imprimante RH', 'Imprimante', 'IMP001', 'Canon', 'imageRUNNER C3025i', '2023-05-10', '2026-05-10', 'Actif', 'Service RH', 'Service RH', 12000),
  ('Switch Réseau', 'Réseau', 'SW001', 'Cisco', 'Catalyst 2960-X', '2022-09-15', '2025-09-15', 'En maintenance', 'Salle technique', 'Hassan Mouhib', 8900)
ON CONFLICT (serial_number) DO NOTHING;

-- Insertion des lignes télécom
INSERT INTO telecom_lines (number, provider, type, assigned_to, department, monthly_cost, contract_start, contract_end, status) VALUES
  ('+212 6 12 34 56 78', 'IAM', 'Mobile', 'Ahmed Benali', 'Direction', 150, '2023-01-01', '2024-12-31', 'Actif'),
  ('+212 5 37 12 34 56', 'INWI', 'Fixe', 'Service Commercial', 'Commercial', 200, '2023-06-01', '2025-05-31', 'Actif'),
  ('+212 6 98 76 54 32', 'IAM', 'Mobile', 'Youssef Idrissi', 'Technique', 120, '2023-03-01', '2024-02-29', 'Actif'),
  ('+212 5 29 87 65 43', 'INWI', 'Internet', 'Service IT', 'IT', 450, '2023-01-01', '2025-12-31', 'Actif'),
  ('+212 6 55 44 33 22', 'IAM', 'Data', 'Khadija Tazi', 'Marketing', 80, '2023-07-01', '2024-06-30', 'Suspendu')
ON CONFLICT DO NOTHING;

-- Insertion des achats
INSERT INTO purchases (description, category, supplier, amount, currency, purchase_date, status, budget_line, requester) VALUES
  ('Ordinateurs portables équipe développement', 'Matériel informatique', 'SEDD Informatique', 25000, 'MAD', '2024-02-15', 'Livré', 'Équipements IT', 'Youssef Alami'),
  ('Licences Microsoft Office 365', 'Logiciels', 'Microsoft Maroc', 15000, 'MAD', '2024-01-10', 'Facturé', 'Licences', 'Khadija Bennani'),
  ('Serveur de sauvegarde', 'Infrastructure', 'HP Maroc', 35000, 'MAD', '2024-03-05', 'Livré', 'Infrastructure', 'Hassan Idrissi'),
  ('Equipements réseau WiFi', 'Réseau', 'Cisco Maroc', 18000, 'MAD', '2024-04-12', 'Approuvé', 'Réseau', 'Omar Benjelloun'),
  ('Logiciel antivirus entreprise', 'Sécurité', 'Kaspersky Maroc', 8500, 'MAD', '2024-05-08', 'En attente', 'Sécurité', 'Aicha Berrada')
ON CONFLICT DO NOTHING;

-- Insertion des tickets
INSERT INTO tickets (title, description, priority, status, category, requester, assigned_to, resolution_time) VALUES
  ('Problème de connexion réseau', 'Impossible de se connecter au réseau interne depuis le bureau 205', 'Haute', 'En cours', 'Réseau', 'Omar Tazi', 'Hassan Idrissi', NULL),
  ('Installation logiciel comptabilité', 'Demande d''installation du logiciel Sage sur 5 postes', 'Moyenne', 'Ouvert', 'Installation', 'Aicha Benjelloun', 'Rachid Mouhib', NULL),
  ('Panne imprimante service RH', 'Imprimante en panne, bourrage papier récurrent', 'Basse', 'Résolu', 'Maintenance', 'Nadia Fassi', 'Mehdi Chakir', 120),
  ('Demande accès serveur FTP', 'Besoin accès serveur FTP pour transfert fichiers clients', 'Haute', 'En cours', 'Accès', 'Karim Lamrani', 'Hassan Idrissi', NULL),
  ('Formation Teams', 'Formation équipe marketing sur Microsoft Teams', 'Moyenne', 'Terminé', 'Formation', 'Salma Berrada', 'Youssef Alami', 180)
ON CONFLICT DO NOTHING;

-- Insertion des projets
INSERT INTO projects (name, description, status, start_date, end_date, budget, spent, progress, manager, priority, risk_level) VALUES
  ('Migration vers Windows 11', 'Migration de tous les postes de travail vers Windows 11 pour améliorer la sécurité', 'En cours', '2024-01-01', '2024-06-30', 120000, 85000, 70, 'Karim Bennani', 'Haute', 'Moyen'),
  ('Mise à niveau infrastructure réseau', 'Remplacement des équipements réseau obsolètes et mise en place WiFi 6', 'Planifié', '2024-03-01', '2024-09-30', 200000, 0, 0, 'Nadia Alaoui', 'Moyenne', 'Faible'),
  ('Virtualisation serveurs', 'Migration vers infrastructure virtualisée VMware', 'En cours', '2024-02-01', '2024-08-31', 150000, 45000, 30, 'Hassan Idrissi', 'Haute', 'Élevé'),
  ('Déploiement solution CRM', 'Implémentation nouveau système CRM pour équipes commerciales', 'Planifié', '2024-04-01', '2024-10-31', 80000, 0, 0, 'Aicha Berrada', 'Moyenne', 'Moyen')
ON CONFLICT DO NOTHING;

-- Insertion des tâches avec noms marocains
INSERT INTO tasks (title, description, project_id, assigned_to, status, priority, start_date, due_date, completion_date, estimated_hours, actual_hours) VALUES
  ('Configuration serveur principal', 'Installation et configuration du nouveau serveur de base de données', (SELECT id FROM projects WHERE name = 'Virtualisation serveurs'), 'Mehdi Chakir', 'En cours', 'Haute', '2024-12-10', '2024-12-20', NULL, 16, 8),
  ('Formation utilisateurs Windows 11', 'Formation des utilisateurs sur les nouvelles fonctionnalités Windows 11', (SELECT id FROM projects WHERE name = 'Migration vers Windows 11'), 'Salma Berrada', 'À faire', 'Moyenne', '2024-12-18', '2024-12-25', NULL, 24, NULL),
  ('Tests réseau WiFi', 'Tests de performance et couverture du nouveau réseau WiFi', (SELECT id FROM projects WHERE name = 'Mise à niveau infrastructure réseau'), 'Omar Benjelloun', 'À faire', 'Moyenne', '2024-12-20', '2024-12-27', NULL, 12, NULL),
  ('Sauvegarde des données', 'Migration et sauvegarde des données avant virtualisation', (SELECT id FROM projects WHERE name = 'Virtualisation serveurs'), 'Fatima Zahra Alami', 'En révision', 'Haute', '2024-12-05', '2024-12-15', NULL, 20, 18),
  ('Documentation CRM', 'Rédaction de la documentation utilisateur pour le nouveau CRM', (SELECT id FROM projects WHERE name = 'Déploiement solution CRM'), 'Khadija Bennani', 'À faire', 'Basse', '2024-12-22', '2024-12-30', NULL, 8, NULL)
ON CONFLICT DO NOTHING;

-- Insertion des alertes
INSERT INTO alerts (type, title, message, domain, read) VALUES
  ('warning', 'Garanties expirantes', '3 équipements arrivent en fin de garantie ce mois-ci', 'Parc', false),
  ('error', 'Dépassement budget Q4', 'Budget achats T4 dépassé de 15% - Action requise', 'Achats', false),
  ('info', 'Renouvellement contrat INWI', 'Contrat INWI arrive à échéance en janvier 2025', 'Télécom', true),
  ('warning', 'Tickets en attente', '5 tickets critiques sans assignation depuis plus de 24h', 'Support', false),
  ('success', 'Projet Windows 11', 'Migration Windows 11 - 70% terminé, dans les délais', 'Projets', true),
  ('error', 'Serveur en panne', 'Serveur de sauvegarde indisponible depuis 2h', 'Parc', false)
ON CONFLICT DO NOTHING;

-- Fonction pour mettre à jour automatiquement updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers pour mise à jour automatique de updated_at
CREATE TRIGGER update_assets_updated_at BEFORE UPDATE ON assets FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_telecom_lines_updated_at BEFORE UPDATE ON telecom_lines FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_purchases_updated_at BEFORE UPDATE ON purchases FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_tickets_updated_at BEFORE UPDATE ON tickets FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_tasks_updated_at BEFORE UPDATE ON tasks FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();