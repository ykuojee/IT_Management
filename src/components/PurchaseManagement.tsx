import React, { useState } from 'react';
import { Search, Plus, Download, BarChart3, Calendar, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Purchase } from '../types';

interface PurchaseManagementProps {
  purchases: Purchase[];
  onAddPurchase: (purchase: Omit<Purchase, 'id'>) => void;
}

export function PurchaseManagement({ purchases, onAddPurchase }: PurchaseManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [viewMode, setViewMode] = useState('list');
  const [timeFilter, setTimeFilter] = useState('monthly');

  // Generate mock data for charts
  const monthlyData = [
    { period: 'Jan', amount: 45000, budget: 50000 },
    { period: 'Fév', amount: 52000, budget: 55000 },
    { period: 'Mar', amount: 48000, budget: 50000 },
    { period: 'Avr', amount: 61000, budget: 60000 },
    { period: 'Mai', amount: 43000, budget: 45000 },
    { period: 'Jun', amount: 67000, budget: 65000 }
  ];

  const yearlyData = [
    { period: '2022', amount: 580000, budget: 600000 },
    { period: '2023', amount: 650000, budget: 700000 },
    { period: '2024', amount: 720000, budget: 750000 }
  ];

  const weeklyData = [
    { period: 'S1', amount: 12000, budget: 15000 },
    { period: 'S2', amount: 18000, budget: 16000 },
    { period: 'S3', amount: 14000, budget: 15000 },
    { period: 'S4', amount: 16000, budget: 15000 }
  ];

  const getChartData = () => {
    switch (timeFilter) {
      case 'yearly': return yearlyData;
      case 'weekly': return weeklyData;
      default: return monthlyData;
    }
  };

  const filteredPurchases = purchases.filter(purchase =>
    purchase.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    purchase.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
    purchase.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const colors = {
      'En attente': 'bg-yellow-100 text-yellow-800',
      'Approuvé': 'bg-blue-100 text-blue-800',
      'Livré': 'bg-green-100 text-green-800',
      'Facturé': 'bg-purple-100 text-purple-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Achats IT</h1>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Nouvel achat</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            <Download className="h-4 w-4" />
            <span>Exporter</span>
          </button>
        </div>
      </div>

      {/* Top Action Buttons */}
      <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setViewMode('analytics')}
            className="flex items-center space-x-2 px-3 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
          >
            <BarChart3 className="h-4 w-4" />
            <span>Analyse budgétaire</span>
          </button>
          <button
            onClick={() => setViewMode('list')}
            className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <span>Liste des achats</span>
          </button>
          <button className="flex items-center space-x-2 px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
            <TrendingUp className="h-4 w-4" />
            <span>Tendances</span>
          </button>
          <button className="flex items-center space-x-2 px-3 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors">
            <Calendar className="h-4 w-4" />
            <span>Planning achats</span>
          </button>
        </div>
      </div>

      {/* Analytics View */}
      {viewMode === 'analytics' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Évolution Budget vs Dépenses</h2>
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="yearly">Annuelle</option>
                <option value="monthly">Mensuelle</option>
                <option value="weekly">Hebdomadaire</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={getChartData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="period" />
                <YAxis />
                <Bar dataKey="budget" fill="#2563EB" name="Budget" />
                <Bar dataKey="amount" fill="#059669" name="Dépensé" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Budget Total 2024</h3>
              <p className="text-3xl font-bold text-blue-600">750,000 DH</p>
              <p className="text-sm text-gray-600">Budget annuel alloué</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Dépenses actuelles</h3>
              <p className="text-3xl font-bold text-green-600">426,000 DH</p>
              <p className="text-sm text-gray-600">57% du budget utilisé</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Budget restant</h3>
              <p className="text-3xl font-bold text-orange-600">324,000 DH</p>
              <p className="text-sm text-gray-600">43% disponible</p>
            </div>
          </div>
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <>
          {/* Search Bar */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="relative">
              <Search className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher par description, fournisseur ou catégorie..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Purchases Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Catégorie</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fournisseur</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Montant (MAD)</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Demandeur</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredPurchases.map((purchase) => (
                    <tr key={purchase.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">{purchase.description}</div>
                        <div className="text-sm text-gray-500">{purchase.budget_line}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{purchase.category}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{purchase.supplier}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{purchase.amount.toLocaleString()} DH</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{new Date(purchase.purchase_date).toLocaleDateString('fr-FR')}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(purchase.status)}`}>
                          {purchase.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{purchase.requester}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}