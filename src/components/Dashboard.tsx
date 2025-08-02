import React, { useState } from 'react';
import { 
  Upload, 
  FileText, 
  Image, 
  Video, 
  Music, 
  Archive, 
  Search, 
  Filter, 
  Grid, 
  List, 
  Download, 
  Share2, 
  Trash2, 
  Eye, 
  Plus,
  HardDrive,
  Settings,
  LogOut,
  User,
  Bell,
  Calendar,
  Tag,
  FolderPlus,
  Folder,
  FolderOpen,
  Camera,
  FileImage,
  Play,
  Headphones,
  File
} from 'lucide-react';

interface DashboardProps {
  user: {
    name: string;
    email: string;
    plan: string;
    storageUsed: number;
    storageTotal: number;
  };
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'files' | 'upload' | 'settings'>('files');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const [uploadMetadata, setUploadMetadata] = useState<{[key: string]: any}>({});

  // Génération d'avatar automatique basé sur les initiales
  const generateAvatar = (name: string) => {
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
    const colors = [
      'bg-emerald-500', 'bg-blue-500', 'bg-purple-500', 'bg-pink-500', 
      'bg-yellow-500', 'bg-red-500', 'bg-indigo-500', 'bg-green-500'
    ];
    const colorIndex = name.length % colors.length;
    return { initials, color: colors[colorIndex] };
  };

  const avatar = generateAvatar(user.name);

  // Structure de dossiers organisée
  const folders = [
    {
      id: 'images',
      name: 'Images',
      icon: <Image className="w-5 h-5 text-blue-500" />,
      count: 12,
      size: 45.2,
      color: 'bg-blue-50 border-blue-200'
    },
    {
      id: 'documents',
      name: 'Documents',
      icon: <FileText className="w-5 h-5 text-green-500" />,
      count: 8,
      size: 23.1,
      color: 'bg-green-50 border-green-200'
    },
    {
      id: 'videos',
      name: 'Vidéos',
      icon: <Video className="w-5 h-5 text-red-500" />,
      count: 3,
      size: 180.5,
      color: 'bg-red-50 border-red-200'
    },
    {
      id: 'audio',
      name: 'Audio',
      icon: <Music className="w-5 h-5 text-purple-500" />,
      count: 15,
      size: 67.8,
      color: 'bg-purple-50 border-purple-200'
    },
    {
      id: 'archives',
      name: 'Archives',
      icon: <Archive className="w-5 h-5 text-yellow-500" />,
      count: 5,
      size: 12.4,
      color: 'bg-yellow-50 border-yellow-200'
    }
  ];

  // Données simulées des fichiers organisés par dossier
  const [filesByFolder, setFilesByFolder] = useState({
    images: [
      {
        id: '1',
        name: 'Photo_Famille_2024.jpg',
        type: 'image',
        size: 2.5,
        category: 'famille',
        uploadDate: '2024-01-15',
        description: 'Photo de famille lors du réveillon',
        tags: ['famille', 'fête', '2024'],
        url: 'https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
      },
      {
        id: '2',
        name: 'Vacances_Kribi.jpg',
        type: 'image',
        size: 3.2,
        category: 'personnel',
        uploadDate: '2024-01-12',
        description: 'Vacances à la plage de Kribi',
        tags: ['vacances', 'plage', 'kribi'],
        url: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
      }
    ],
    documents: [
      {
        id: '3',
        name: 'Contrat_Travail.pdf',
        type: 'document',
        size: 1.2,
        category: 'travail',
        uploadDate: '2024-01-10',
        description: 'Contrat de travail signé',
        tags: ['contrat', 'travail', 'important'],
        url: null
      },
      {
        id: '4',
        name: 'Facture_Electricite.pdf',
        type: 'document',
        size: 0.8,
        category: 'personnel',
        uploadDate: '2024-01-08',
        description: 'Facture ENEO janvier 2024',
        tags: ['facture', 'eneo', 'electricité'],
        url: null
      }
    ],
    videos: [
      {
        id: '5',
        name: 'Video_Mariage.mp4',
        type: 'video',
        size: 150.8,
        category: 'famille',
        uploadDate: '2024-01-05',
        description: 'Vidéo du mariage de mon frère',
        tags: ['mariage', 'famille', 'souvenir'],
        url: null
      }
    ],
    audio: [
      {
        id: '6',
        name: 'Musique_Makossa.mp3',
        type: 'audio',
        size: 4.2,
        category: 'personnel',
        uploadDate: '2024-01-03',
        description: 'Collection de musique makossa',
        tags: ['musique', 'makossa', 'cameroun'],
        url: null
      }
    ],
    archives: [
      {
        id: '7',
        name: 'Backup_Photos_2023.zip',
        type: 'archive',
        size: 12.4,
        category: 'personnel',
        uploadDate: '2024-01-01',
        description: 'Sauvegarde photos année 2023',
        tags: ['backup', 'photos', '2023'],
        url: null
      }
    ]
  });

  const storagePercentage = (user.storageUsed / user.storageTotal) * 100;

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image': return <FileImage className="w-6 h-6 text-blue-500" />;
      case 'video': return <Play className="w-6 h-6 text-red-500" />;
      case 'audio': return <Headphones className="w-6 h-6 text-purple-500" />;
      case 'document': return <FileText className="w-6 h-6 text-green-500" />;
      case 'archive': return <Archive className="w-6 h-6 text-yellow-500" />;
      default: return <File className="w-6 h-6 text-gray-500" />;
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);
    setUploadFiles(selectedFiles);
    
    // Initialiser les métadonnées pour chaque fichier
    const metadata: {[key: string]: any} = {};
    selectedFiles.forEach(file => {
      metadata[file.name] = {
        category: 'autre',
        description: '',
        tags: [],
        documentDate: new Date().toISOString().split('T')[0]
      };
    });
    setUploadMetadata(metadata);
  };

  const handleUploadSubmit = () => {
    // Simulation de l'upload avec organisation automatique par dossier
    uploadFiles.forEach(file => {
      const fileType = file.type.startsWith('image/') ? 'image' : 
                      file.type.startsWith('video/') ? 'video' :
                      file.type.startsWith('audio/') ? 'audio' : 
                      file.name.endsWith('.zip') || file.name.endsWith('.rar') ? 'archive' : 'document';
      
      const folderKey = fileType === 'image' ? 'images' :
                       fileType === 'video' ? 'videos' :
                       fileType === 'audio' ? 'audio' :
                       fileType === 'archive' ? 'archives' : 'documents';

      const newFile = {
        id: Date.now().toString() + Math.random(),
        name: file.name,
        type: fileType,
        size: file.size / (1024 * 1024), // Convert to MB
        category: uploadMetadata[file.name]?.category || 'autre',
        uploadDate: new Date().toISOString().split('T')[0],
        description: uploadMetadata[file.name]?.description || '',
        tags: uploadMetadata[file.name]?.tags || [],
        url: file.type.startsWith('image/') ? URL.createObjectURL(file) : null
      };
      
      setFilesByFolder(prev => ({
        ...prev,
        [folderKey]: [newFile, ...(prev[folderKey] || [])]
      }));
    });
    
    setUploadFiles([]);
    setUploadMetadata({});
    setActiveTab('files');
    alert('Fichiers uploadés et organisés automatiquement !');
  };

  const getCurrentFiles = () => {
    if (!selectedFolder) return [];
    return filesByFolder[selectedFolder] || [];
  };

  const filteredFiles = getCurrentFiles().filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         file.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         file.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || file.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                  CloudStore Cameroun
                </h1>
                <p className="text-xs text-gray-500">Tableau de bord</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Bell className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-2">
                <div className={`w-8 h-8 ${avatar.color} rounded-full flex items-center justify-center shadow-lg`}>
                  <span className="text-white font-bold text-sm">{avatar.initials}</span>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.plan}</p>
                </div>
              </div>
              <button 
                onClick={onLogout}
                className="p-2 text-gray-400 hover:text-red-600 transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              {/* User Profile */}
              <div className="text-center mb-6">
                <div className={`w-16 h-16 ${avatar.color} rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                  <span className="text-white font-bold text-xl">{avatar.initials}</span>
                </div>
                <h3 className="font-bold text-gray-900">{user.name}</h3>
                <p className="text-sm text-gray-500">{user.email}</p>
                <span className="inline-block bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium mt-2">
                  Plan {user.plan}
                </span>
              </div>

              {/* Storage Usage */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Stockage utilisé</span>
                  <span className="text-sm text-gray-500">
                    {user.storageUsed.toFixed(1)} / {user.storageTotal} GB
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all ${
                      storagePercentage > 90 ? 'bg-red-500' :
                      storagePercentage > 70 ? 'bg-yellow-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min(storagePercentage, 100)}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {storagePercentage.toFixed(1)}% utilisé
                </p>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                <button
                  onClick={() => {
                    setActiveTab('files');
                    setSelectedFolder(null);
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                    activeTab === 'files' && !selectedFolder ? 'bg-emerald-100 text-emerald-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <HardDrive className="w-5 h-5" />
                  <span>Vue d'ensemble</span>
                </button>
                <button
                  onClick={() => setActiveTab('upload')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                    activeTab === 'upload' ? 'bg-emerald-100 text-emerald-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Upload className="w-5 h-5" />
                  <span>Télécharger</span>
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                    activeTab === 'settings' ? 'bg-emerald-100 text-emerald-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Settings className="w-5 h-5" />
                  <span>Paramètres</span>
                </button>
              </nav>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-gray-900 mb-4">Statistiques</h3>
              <div className="space-y-3">
                {folders.map(folder => (
                  <div key={folder.id} className="flex justify-between">
                    <span className="text-sm text-gray-600 flex items-center space-x-2">
                      {folder.icon}
                      <span>{folder.name}</span>
                    </span>
                    <span className="font-semibold">{folder.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'files' && !selectedFolder && (
              <div className="space-y-6">
                {/* Folders Overview */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Mes Dossiers</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {folders.map((folder) => (
                      <div 
                        key={folder.id}
                        onClick={() => {
                          setSelectedFolder(folder.id);
                          setActiveTab('files');
                        }}
                        className={`${folder.color} border-2 rounded-2xl p-6 cursor-pointer hover:shadow-lg transition-all transform hover:scale-105`}
                      >
                        <div className="flex items-center justify-between mb-4">
                          {folder.icon}
                          <span className="text-sm font-medium text-gray-600">{folder.count} fichiers</span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{folder.name}</h3>
                        <p className="text-sm text-gray-600">{folder.size.toFixed(1)} MB utilisés</p>
                        <div className="mt-3 w-full bg-white/50 rounded-full h-2">
                          <div 
                            className="bg-current h-2 rounded-full opacity-60"
                            style={{ width: `${Math.min((folder.size / (user.storageTotal * 1024)) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Files */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Fichiers récents</h3>
                  <div className="space-y-3">
                    {Object.values(filesByFolder).flat().slice(0, 5).map((file) => (
                      <div key={file.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg">
                        {getFileIcon(file.type)}
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{file.name}</p>
                          <p className="text-sm text-gray-500">{file.uploadDate} • {file.size.toFixed(1)} MB</p>
                        </div>
                        <div className="flex space-x-2">
                          <button className="p-1 text-gray-400 hover:text-blue-600">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-1 text-gray-400 hover:text-emerald-600">
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'files' && selectedFolder && (
              <div className="bg-white rounded-2xl shadow-lg">
                {/* Folder Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center space-x-4 mb-4">
                    <button
                      onClick={() => setSelectedFolder(null)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <ArrowLeft className="w-5 h-5 text-gray-600" />
                    </button>
                    <div className="flex items-center space-x-3">
                      {folders.find(f => f.id === selectedFolder)?.icon}
                      <h2 className="text-2xl font-bold text-gray-900">
                        {folders.find(f => f.id === selectedFolder)?.name}
                      </h2>
                    </div>
                  </div>
                  
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                    <p className="text-gray-600">
                      {getCurrentFiles().length} fichiers • {folders.find(f => f.id === selectedFolder)?.size.toFixed(1)} MB
                    </p>
                    
                    <div className="flex items-center space-x-4">
                      {/* Search */}
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          placeholder="Rechercher..."
                        />
                      </div>
                      
                      {/* View Mode */}
                      <div className="flex border border-gray-200 rounded-lg">
                        <button
                          onClick={() => setViewMode('grid')}
                          className={`p-2 ${viewMode === 'grid' ? 'bg-emerald-100 text-emerald-600' : 'text-gray-400'}`}
                        >
                          <Grid className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setViewMode('list')}
                          className={`p-2 ${viewMode === 'list' ? 'bg-emerald-100 text-emerald-600' : 'text-gray-400'}`}
                        >
                          <List className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Files Content */}
                <div className="p-6">
                  {filteredFiles.length === 0 ? (
                    <div className="text-center py-12">
                      <Folder className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">Dossier vide</h3>
                      <p className="text-gray-500">Aucun fichier dans ce dossier pour le moment.</p>
                    </div>
                  ) : viewMode === 'grid' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredFiles.map((file) => (
                        <div key={file.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow">
                          <div className="flex items-center justify-between mb-3">
                            {getFileIcon(file.type)}
                            <div className="flex space-x-2">
                              <button className="p-1 text-gray-400 hover:text-blue-600">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button className="p-1 text-gray-400 hover:text-emerald-600">
                                <Download className="w-4 h-4" />
                              </button>
                              <button className="p-1 text-gray-400 hover:text-purple-600">
                                <Share2 className="w-4 h-4" />
                              </button>
                              <button className="p-1 text-gray-400 hover:text-red-600">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          
                          {file.url && (
                            <img 
                              src={file.url} 
                              alt={file.name}
                              className="w-full h-32 object-cover rounded-lg mb-3"
                            />
                          )}
                          
                          <h4 className="font-medium text-gray-900 mb-1 truncate">{file.name}</h4>
                          <p className="text-sm text-gray-500 mb-2">{file.size.toFixed(1)} MB</p>
                          <p className="text-xs text-gray-400 mb-2">{file.description}</p>
                          
                          <div className="flex flex-wrap gap-1">
                            {file.tags.slice(0, 2).map((tag, index) => (
                              <span key={index} className="px-2 py-1 bg-gray-100 text-xs text-gray-600 rounded">
                                {tag}
                              </span>
                            ))}
                            {file.tags.length > 2 && (
                              <span className="px-2 py-1 bg-gray-100 text-xs text-gray-600 rounded">
                                +{file.tags.length - 2}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Nom</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Taille</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Catégorie</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredFiles.map((file) => (
                            <tr key={file.id} className="border-b border-gray-100 hover:bg-gray-50">
                              <td className="py-3 px-4">
                                <div className="flex items-center space-x-3">
                                  {getFileIcon(file.type)}
                                  <span className="font-medium text-gray-900">{file.name}</span>
                                </div>
                              </td>
                              <td className="py-3 px-4 text-gray-600">{file.size.toFixed(1)} MB</td>
                              <td className="py-3 px-4 text-gray-600 capitalize">{file.category}</td>
                              <td className="py-3 px-4 text-gray-600">{file.uploadDate}</td>
                              <td className="py-3 px-4">
                                <div className="flex space-x-2">
                                  <button className="p-1 text-gray-400 hover:text-blue-600">
                                    <Eye className="w-4 h-4" />
                                  </button>
                                  <button className="p-1 text-gray-400 hover:text-emerald-600">
                                    <Download className="w-4 h-4" />
                                  </button>
                                  <button className="p-1 text-gray-400 hover:text-purple-600">
                                    <Share2 className="w-4 h-4" />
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
                  )}
                </div>
              </div>
            )}

            {activeTab === 'upload' && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Télécharger des fichiers</h2>
                
                {uploadFiles.length === 0 ? (
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center">
                    <Upload className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Glissez-déposez vos fichiers ici
                    </h3>
                    <p className="text-gray-500 mb-4">
                      Les fichiers seront automatiquement organisés par type
                    </p>
                    <input
                      type="file"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className="bg-emerald-500 text-white px-6 py-3 rounded-lg hover:bg-emerald-600 transition-colors cursor-pointer inline-block"
                    >
                      Sélectionner des fichiers
                    </label>
                    <p className="text-xs text-gray-400 mt-4">
                      Formats supportés: Images, Documents, Vidéos, Audio, Archives • Max 100MB par fichier
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <h3 className="text-lg font-medium text-gray-900">
                      Fichiers sélectionnés ({uploadFiles.length})
                    </h3>
                    
                    {uploadFiles.map((file, index) => (
                      <div key={index} className="border border-gray-200 rounded-xl p-6">
                        <div className="flex items-center space-x-4 mb-4">
                          {getFileIcon(file.type.split('/')[0])}
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{file.name}</h4>
                            <p className="text-sm text-gray-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                          </div>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Catégorie *
                            </label>
                            <select
                              value={uploadMetadata[file.name]?.category || 'autre'}
                              onChange={(e) => setUploadMetadata(prev => ({
                                ...prev,
                                [file.name]: { ...prev[file.name], category: e.target.value }
                              }))}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            >
                              <option value="famille">Famille</option>
                              <option value="travail">Travail</option>
                              <option value="personnel">Personnel</option>
                              <option value="medical">Médical</option>
                              <option value="juridique">Juridique</option>
                              <option value="education">Éducation</option>
                              <option value="autre">Autre</option>
                            </select>
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Date du document
                            </label>
                            <input
                              type="date"
                              value={uploadMetadata[file.name]?.documentDate || ''}
                              onChange={(e) => setUploadMetadata(prev => ({
                                ...prev,
                                [file.name]: { ...prev[file.name], documentDate: e.target.value }
                              }))}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            />
                          </div>
                        </div>
                        
                        <div className="mt-4">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Description / Raison
                          </label>
                          <textarea
                            value={uploadMetadata[file.name]?.description || ''}
                            onChange={(e) => setUploadMetadata(prev => ({
                              ...prev,
                              [file.name]: { ...prev[file.name], description: e.target.value }
                            }))}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            rows={2}
                            placeholder="Décrivez ce fichier ou pourquoi vous le stockez..."
                          />
                        </div>
                        
                        <div className="mt-4">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Mots-clés (séparés par des virgules)
                          </label>
                          <input
                            type="text"
                            value={uploadMetadata[file.name]?.tags?.join(', ') || ''}
                            onChange={(e) => setUploadMetadata(prev => ({
                              ...prev,
                              [file.name]: { 
                                ...prev[file.name], 
                                tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)
                              }
                            }))}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            placeholder="famille, important, 2024..."
                          />
                        </div>
                      </div>
                    ))}
                    
                    <div className="flex space-x-4">
                      <button
                        onClick={handleUploadSubmit}
                        className="bg-emerald-500 text-white px-6 py-3 rounded-lg hover:bg-emerald-600 transition-colors flex items-center space-x-2"
                      >
                        <Upload className="w-5 h-5" />
                        <span>Télécharger et organiser</span>
                      </button>
                      <button
                        onClick={() => {
                          setUploadFiles([]);
                          setUploadMetadata({});
                        }}
                        className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Annuler
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-6">
                {/* Account Settings */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Paramètres du compte</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-center space-x-6">
                      <div className={`w-20 h-20 ${avatar.color} rounded-full flex items-center justify-center shadow-lg`}>
                        <span className="text-white font-bold text-2xl">{avatar.initials}</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{user.name}</h3>
                        <p className="text-gray-600">{user.email}</p>
                        <p className="text-sm text-emerald-600">Photo de profil générée automatiquement</p>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nom complet
                        </label>
                        <input
                          type="text"
                          value={user.name}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          value={user.email}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                    </div>
                    
                    <button className="bg-emerald-500 text-white px-6 py-3 rounded-xl hover:bg-emerald-600 transition-colors">
                      Sauvegarder les modifications
                    </button>
                  </div>
                </div>

                {/* Subscription */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Abonnement</h2>
                  
                  <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl p-6 mb-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">Plan {user.plan}</h3>
                        <p className="text-gray-600">{user.storageTotal} GB de stockage</p>
                      </div>
                      <button className="bg-emerald-500 text-white px-6 py-3 rounded-xl hover:bg-emerald-600 transition-colors">
                        Changer de plan
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-medium text-gray-900">Historique des paiements</h4>
                    <div className="border border-gray-200 rounded-xl overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Plan</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Montant</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Statut</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-t border-gray-200">
                            <td className="py-3 px-4">15/01/2024</td>
                            <td className="py-3 px-4">Plan Gratuit</td>
                            <td className="py-3 px-4">0 XAF</td>
                            <td className="py-3 px-4">
                              <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                                Actif
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;