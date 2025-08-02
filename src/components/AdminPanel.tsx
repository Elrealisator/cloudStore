import React, { useState } from 'react';
import { 
  Users, 
  HardDrive, 
  CreditCard, 
  Settings, 
  BarChart3, 
  FileText, 
  Shield, 
  Bell,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  DollarSign
} from 'lucide-react';

interface AdminPanelProps {
  onBack: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'payments' | 'storage' | 'settings'>('dashboard');
  const [searchTerm, setSearchTerm] = useState('');

  // Données simulées
  const stats = {
    totalUsers: 1247,
    activeUsers: 892,
    totalStorage: 15.6, // TB
    usedStorage: 8.9, // TB
    monthlyRevenue: 2450000, // XAF
    pendingPayments: 15
  };

  const users = [
    {
      id: '1',
      name: 'Marie Ngono',
      email: 'marie.ngono@email.com',
      plan: 'Famille',
      storageUsed: 35.2,
      storageTotal: 50,
      status: 'active',
      joinDate: '2024-01-15',
      lastLogin: '2024-01-20'
    },
    {
      id: '2',
      name: 'Jean-Paul Mballa',
      email: 'jp.mballa@email.com',
      plan: 'Personnel',
      storageUsed: 78.5,
      storageTotal: 100,
      status: 'active',
      joinDate: '2024-01-10',
      lastLogin: '2024-01-19'
    },
    {
      id: '3',
      name: 'Dr. Kameni',
      email: 'dr.kameni@clinic.cm',
      plan: 'Professionnel',
      storageUsed: 245.8,
      storageTotal: 500,
      status: 'suspended',
      joinDate: '2024-01-05',
      lastLogin: '2024-01-18'
    }
  ];

  const payments = [
    {
      id: '1',
      user: 'Marie Ngono',
      plan: 'Famille',
      amount: 5000,
      method: 'Orange Money',
      status: 'completed',
      date: '2024-01-20',
      transactionId: 'OM123456789'
    },
    {
      id: '2',
      user: 'Jean-Paul Mballa',
      plan: 'Personnel',
      amount: 8000,
      method: 'Livraison',
      status: 'pending',
      date: '2024-01-19',
      transactionId: 'DEL987654321'
    },
    {
      id: '3',
      user: 'Dr. Kameni',
      plan: 'Professionnel',
      amount: 25000,
      method: 'Orange Money',
      status: 'failed',
      date: '2024-01-18',
      transactionId: 'OM555666777'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
      case 'completed':
        return <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">Actif</span>;
      case 'suspended':
      case 'failed':
        return <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs">Suspendu</span>;
      case 'pending':
        return <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs">En attente</span>;
      default:
        return <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">Inconnu</span>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Panel Administrateur
                </h1>
                <p className="text-xs text-gray-500">CloudStore Cameroun</p>
              </div>
            </div>
            
            <button 
              onClick={onBack}
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Retour au site
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                    activeTab === 'dashboard' ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <BarChart3 className="w-5 h-5" />
                  <span>Tableau de bord</span>
                </button>
                <button
                  onClick={() => setActiveTab('users')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                    activeTab === 'users' ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Users className="w-5 h-5" />
                  <span>Utilisateurs</span>
                </button>
                <button
                  onClick={() => setActiveTab('payments')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                    activeTab === 'payments' ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span>Paiements</span>
                </button>
                <button
                  onClick={() => setActiveTab('storage')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                    activeTab === 'storage' ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <HardDrive className="w-5 h-5" />
                  <span>Stockage</span>
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                    activeTab === 'settings' ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Settings className="w-5 h-5" />
                  <span>Paramètres</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Utilisateurs totaux</p>
                        <p className="text-3xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</p>
                        <p className="text-sm text-green-600">+12% ce mois</p>
                      </div>
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <Users className="w-6 h-6 text-blue-600" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Stockage utilisé</p>
                        <p className="text-3xl font-bold text-gray-900">{stats.usedStorage} TB</p>
                        <p className="text-sm text-gray-500">sur {stats.totalStorage} TB</p>
                      </div>
                      <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                        <HardDrive className="w-6 h-6 text-emerald-600" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Revenus mensuels</p>
                        <p className="text-3xl font-bold text-gray-900">{(stats.monthlyRevenue / 1000).toFixed(0)}K XAF</p>
                        <p className="text-sm text-green-600">+8% ce mois</p>
                      </div>
                      <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                        <DollarSign className="w-6 h-6 text-purple-600" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Charts and Recent Activity */}
                <div className="grid lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Croissance des utilisateurs</h3>
                    <div className="h-64 bg-gray-50 rounded-xl flex items-center justify-center">
                      <p className="text-gray-500">Graphique des inscriptions (à implémenter)</p>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Activité récente</h3>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <p className="text-sm text-gray-600">Nouvel utilisateur inscrit</p>
                        <span className="text-xs text-gray-400">Il y a 5 min</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <p className="text-sm text-gray-600">Paiement Orange Money reçu</p>
                        <span className="text-xs text-gray-400">Il y a 12 min</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <p className="text-sm text-gray-600">Quota de stockage atteint</p>
                        <span className="text-xs text-gray-400">Il y a 1h</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="bg-white rounded-2xl shadow-lg">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                    <h2 className="text-2xl font-bold text-gray-900">Gestion des utilisateurs</h2>
                    
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                          placeholder="Rechercher un utilisateur..."
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left py-3 px-6 font-medium text-gray-700">Utilisateur</th>
                        <th className="text-left py-3 px-6 font-medium text-gray-700">Plan</th>
                        <th className="text-left py-3 px-6 font-medium text-gray-700">Stockage</th>
                        <th className="text-left py-3 px-6 font-medium text-gray-700">Statut</th>
                        <th className="text-left py-3 px-6 font-medium text-gray-700">Dernière connexion</th>
                        <th className="text-left py-3 px-6 font-medium text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id} className="border-t border-gray-200 hover:bg-gray-50">
                          <td className="py-4 px-6">
                            <div>
                              <p className="font-medium text-gray-900">{user.name}</p>
                              <p className="text-sm text-gray-500">{user.email}</p>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                              {user.plan}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <div>
                              <p className="text-sm text-gray-900">
                                {user.storageUsed.toFixed(1)} / {user.storageTotal} GB
                              </p>
                              <div className="w-20 bg-gray-200 rounded-full h-2 mt-1">
                                <div 
                                  className="bg-emerald-500 h-2 rounded-full"
                                  style={{ width: `${(user.storageUsed / user.storageTotal) * 100}%` }}
                                ></div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            {getStatusBadge(user.status)}
                          </td>
                          <td className="py-4 px-6 text-sm text-gray-600">
                            {user.lastLogin}
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex space-x-2">
                              <button className="p-1 text-gray-400 hover:text-blue-600">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button className="p-1 text-gray-400 hover:text-emerald-600">
                                <Edit className="w-4 h-4" />
                              </button>
                              <button className="p-1 text-gray-400 hover:text-red-600">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'payments' && (
              <div className="bg-white rounded-2xl shadow-lg">
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-2xl font-bold text-gray-900">Gestion des paiements</h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left py-3 px-6 font-medium text-gray-700">Utilisateur</th>
                        <th className="text-left py-3 px-6 font-medium text-gray-700">Plan</th>
                        <th className="text-left py-3 px-6 font-medium text-gray-700">Montant</th>
                        <th className="text-left py-3 px-6 font-medium text-gray-700">Méthode</th>
                        <th className="text-left py-3 px-6 font-medium text-gray-700">Statut</th>
                        <th className="text-left py-3 px-6 font-medium text-gray-700">Date</th>
                        <th className="text-left py-3 px-6 font-medium text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payments.map((payment) => (
                        <tr key={payment.id} className="border-t border-gray-200 hover:bg-gray-50">
                          <td className="py-4 px-6 font-medium text-gray-900">
                            {payment.user}
                          </td>
                          <td className="py-4 px-6">
                            <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                              {payment.plan}
                            </span>
                          </td>
                          <td className="py-4 px-6 font-semibold text-gray-900">
                            {payment.amount.toLocaleString()} XAF
                          </td>
                          <td className="py-4 px-6 text-sm text-gray-600">
                            {payment.method}
                          </td>
                          <td className="py-4 px-6">
                            {getStatusBadge(payment.status)}
                          </td>
                          <td className="py-4 px-6 text-sm text-gray-600">
                            {payment.date}
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex space-x-2">
                              <button className="p-1 text-gray-400 hover:text-blue-600">
                                <Eye className="w-4 h-4" />
                              </button>
                              {payment.status === 'pending' && (
                                <>
                                  <button className="p-1 text-gray-400 hover:text-green-600">
                                    <CheckCircle className="w-4 h-4" />
                                  </button>
                                  <button className="p-1 text-gray-400 hover:text-red-600">
                                    <XCircle className="w-4 h-4" />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'storage' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Gestion du stockage</h2>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">Utilisation globale</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Stockage total</span>
                          <span className="font-semibold">{stats.totalStorage} TB</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Stockage utilisé</span>
                          <span className="font-semibold">{stats.usedStorage} TB</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div 
                            className="bg-emerald-500 h-3 rounded-full"
                            style={{ width: `${(stats.usedStorage / stats.totalStorage) * 100}%` }}
                          ></div>
                        </div>
                        <p className="text-sm text-gray-500">
                          {((stats.usedStorage / stats.totalStorage) * 100).toFixed(1)}% utilisé
                        </p>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">Répartition par type</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Images</span>
                          <span className="font-semibold">3.2 TB</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Documents</span>
                          <span className="font-semibold">2.1 TB</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Vidéos</span>
                          <span className="font-semibold">3.6 TB</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Paramètres système</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Configuration générale</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">Inscriptions ouvertes</p>
                          <p className="text-sm text-gray-500">Permettre aux nouveaux utilisateurs de s'inscrire</p>
                        </div>
                        <button className="bg-emerald-500 text-white px-4 py-2 rounded-lg">
                          Activé
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">Maintenance</p>
                          <p className="text-sm text-gray-500">Mode maintenance du système</p>
                        </div>
                        <button className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg">
                          Désactivé
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Limites de stockage</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Stockage gratuit (GB)
                        </label>
                        <input
                          type="number"
                          defaultValue="5"
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Taille max fichier (MB)
                        </label>
                        <input
                          type="number"
                          defaultValue="100"
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                    </div>
                  </div>

                  <button className="bg-purple-500 text-white px-6 py-3 rounded-xl hover:bg-purple-600 transition-colors">
                    Sauvegarder les paramètres
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;