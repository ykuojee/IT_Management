import React, { useState } from 'react';
import { Download, FileText, BarChart3, Calendar, RefreshCw, Mail } from 'lucide-react';

export function Reports() {
  const [selectedReport, setSelectedReport] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [isGenerating, setIsGenerating] = useState(false);

  const reportTypes = [
    { id: 'inventory', name: 'Inventaire complet du parc', description: 'Liste détaillée de tous les équipements' },
    { id: 'telecom', name: 'Rapport télécom mensuel', description: 'Consommation et coûts télécoms' },
    { id: 'budget', name: 'Analyse budgétaire', description: 'Suivi budget vs dépenses' },
    { id: 'support', name: 'Rapport Service Desk', description: 'Statistiques des tickets et SLA' },
    { id: 'projects', name: 'Avancement des projets', description: 'État et progression des projets SI' },
    { id: 'security', name: 'Rapport de sécurité', description: 'Audit sécurité et conformité' }
  ];

  const handleGenerateReport = async (reportId: string) => {
    setIsGenerating(true);
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate mock CSV content
    const csvContent = generateMockReport(reportId);
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rapport_${reportId}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    setIsGenerating(false);
  };

  const generateMockReport = (reportId: string) => {
    const headers = {
      inventory: 'Équipement,Type,Statut,Valeur (MAD),Lieu,Assigné à',
      telecom: 'Numéro,Opérateur,Type,Coût mensuel (MAD),Assigné à,Statut',
      budget: 'Catégorie,Budget (MAD),Dépensé (MAD),Pourcentage,Écart (MAD)',
      support: 'Ticket,Priorité,Statut,Temps résolution,Satisfaction',
      projects: 'Projet,Statut,Progression,Budget (MAD),Responsable',
      security: 'Audit,Statut,Score,Dernière vérification,Actions requises'
    };

    const data = {
      inventory: [
        'PC Bureau Direction,Ordinateur,Actif,8500,Bureau Direction,Ahmed Benali',
        'Serveur Principal,Serveur,Actif,45000,Salle serveur,Système'
      ],
      telecom: [
        '+212 6 12 34 56 78,IAM,Mobile,150,Fatima Zahra,Actif',
        '+212 5 37 12 34 56,INWI,Fixe,200,Service Commercial,Actif'
      ],
      budget: [
        'Matériel informatique,200000,156000,78%,-44000',
        'Licences,80000,72000,90%,8000'
      ],
      support: [
        'Problème réseau,Haute,Résolu,4h,4.2/5',
        'Installation logiciel,Moyenne,En cours,2h,N/A'
      ],
      projects: [
        'Migration Windows 11,En cours,70%,120000,Karim Bennani',
        'Réseau infrastructure,Planifié,0%,200000,Nadia Alaoui'
      ],
      security: [
        'Audit pare-feu,Conforme,95%,2024-12-01,Aucune',
        'Sauvegarde,Non-conforme,75%,2024-11-15,Mise à jour requise'
      ]
    };

    return `${headers[reportId as keyof typeof headers]}\n${data[reportId as keyof typeof data].join('\n')}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Rapports</h1>
        <div className="flex space-x-2">
          <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            <RefreshCw className="h-4 w-4" />
            <span>Actualiser données</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
            <Mail className="h-4 w-4" />
            <span>Programmation</span>
          </button>
        </div>
      </div>

      {/* Top Action Buttons */}
      <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
        <div className="flex flex-wrap gap-2">
          <button className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            <BarChart3 className="h-4 w-4" />
            <span>Rapports standard</span>
          </button>
          <button className="flex items-center space-x-2 px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
            <FileText className="h-4 w-4" />
            <span>Rapports personnalisés</span>
          </button>
          <button className="flex items-center space-x-2 px-3 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors">
            <Calendar className="h-4 w-4" />
            <span>Historique</span>
          </button>
          <button className="flex items-center space-x-2 px-3 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors">
            <Mail className="h-4 w-4" />
            <span>Envoi automatique</span>
          </button>
        </div>
      </div>

      {/* Report Generation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {reportTypes.map((report) => (
          <div key={report.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{report.name}</h3>
                <p className="text-sm text-gray-600">{report.description}</p>
              </div>
              <FileText className="h-6 w-6 text-blue-600" />
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date début</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date fin</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => handleGenerateReport(report.id)}
                  disabled={isGenerating}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  <Download className="h-4 w-4" />
                  <span>{isGenerating ? 'Génération...' : 'Télécharger'}</span>
                </button>
                <button
                  onClick={() => handleGenerateReport(report.id)}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Générer maintenant</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Statistiques rapides</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">247</div>
            <div className="text-sm text-gray-600">Équipements actifs</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">156</div>
            <div className="text-sm text-gray-600">Lignes télécom</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">67,500 DH</div>
            <div className="text-sm text-gray-600">Achats ce mois</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">35</div>
            <div className="text-sm text-gray-600">Tickets actifs</div>
          </div>
        </div>
      </div>
    </div>
  );
}