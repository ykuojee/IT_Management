import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Monitor, Phone, ShoppingCart, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const budgetData = [
  { month: 'Jan', budget: 50000, spent: 42000 },
  { month: 'Fév', budget: 45000, spent: 48000 },
  { month: 'Mar', budget: 55000, spent: 52000 },
  { month: 'Avr', budget: 60000, spent: 58000 },
  { month: 'Mai', budget: 50000, spent: 45000 },
  { month: 'Jun', budget: 65000, spent: 61000 }
];

const ticketData = [
  { name: 'Résolu', value: 145, color: '#059669' },
  { name: 'En cours', value: 23, color: '#2563EB' },
  { name: 'En attente', value: 12, color: '#EA580C' }
];

const projectData = [
  { month: 'Jan', completed: 3, ongoing: 5 },
  { month: 'Fév', completed: 5, ongoing: 4 },
  { month: 'Mar', completed: 4, ongoing: 6 },
  { month: 'Avr', completed: 6, ongoing: 5 },
  { month: 'Mai', completed: 4, ongoing: 7 },
  { month: 'Jun', completed: 7, ongoing: 6 }
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
        <div className="flex space-x-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Actualiser
          </button>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            Exporter
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Parc Informatique</p>
              <p className="text-2xl font-bold text-gray-900">247</p>
              <p className="text-sm text-green-600">+5% ce mois</p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Monitor className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Lignes Télécom</p>
              <p className="text-2xl font-bold text-gray-900">156</p>
              <p className="text-sm text-gray-500">IAM: 89, INWI: 67</p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Phone className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Budget Mensuel</p>
              <p className="text-2xl font-bold text-gray-900">61,000 DH</p>
              <p className="text-sm text-red-600">-6% vs budget</p>
            </div>
            <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <ShoppingCart className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Tickets Actifs</p>
              <p className="text-2xl font-bold text-gray-900">35</p>
              <p className="text-sm text-blue-600">Temps moyen: 4h</p>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Alertes par Domaine</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <div>
                <p className="font-semibold text-red-900">Parc Informatique</p>
                <p className="text-sm text-red-700">3 garanties expirent ce mois</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="flex items-center space-x-3">
              <Clock className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="font-semibold text-yellow-900">Télécom</p>
                <p className="text-sm text-yellow-700">Contrat INWI à renouveler</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-semibold text-green-900">Achats</p>
                <p className="text-sm text-green-700">Budget Q4 sous contrôle</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Évolution Budget vs Dépenses (MAD)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={budgetData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Bar dataKey="budget" fill="#2563EB" name="Budget" />
              <Bar dataKey="spent" fill="#059669" name="Dépensé" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Répartition des Tickets</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={ticketData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {ticketData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Projets - Évolution Mensuelle</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={projectData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Line type="monotone" dataKey="completed" stroke="#059669" name="Terminés" strokeWidth={2} />
            <Line type="monotone" dataKey="ongoing" stroke="#2563EB" name="En cours" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}