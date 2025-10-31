import React, { useState, useEffect } from 'react';
import { LogIn, UserPlus, Cloud, Menu, X, Power, FileText, Gift } from 'lucide-react';

// --- IMPORTATION DES COMPOSANTS ---

// Composant d'Inscription (SignupPage.tsx)
// NOTE: Vous devez créer ce fichier séparément si vous ne l'avez pas déjà.
interface SignupPageProps {
  onBack: () => void;
  onSuccess: () => void;
  onLoginRedirect: () => void;
}
const SignupPage: React.FC<SignupPageProps> = ({ onBack, onSuccess, onLoginRedirect }) => {
  // Rendu du composant d'inscription (code fourni précédemment)
  // Pour l'intégration, je vais inclure un rendu minimal ici pour éviter les erreurs de compilation,
  // mais dans une application réelle, vous importeriez le fichier réel.
  return (
    <div className="p-10 text-center">
      <h2 className="text-3xl font-bold mb-4">Page d'Inscription</h2>
      <button onClick={onLoginRedirect} className="text-blue-500 hover:underline">Aller à la Connexion</button>
      <button onClick={onBack} className="ml-4 text-gray-500 hover:underline">Retour Accueil</button>
    </div>
  );
};

// Composant de Connexion (LoginPage.tsx) - Fourni par l'utilisateur
interface LoginPageProps {
  onBack: () => void;
  onSuccess: (jwt: string, user: any) => void;
  onNavigateToSignup: () => void;
}
const LoginPage: React.FC<LoginPageProps> = ({ onBack, onSuccess, onNavigateToSignup }) => {
  // Rendu du composant de connexion (code fourni précédemment)
  // Pour l'intégration, j'utilise une version simplifiée pour le test.
  // Dans une application réelle, vous importeriez le code fourni.
  return (
    <div className="p-10 text-center bg-gray-50 min-h-screen flex flex-col items-center justify-center">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Page de Connexion</h2>
      <p className="mb-8 text-gray-600">
        **NOTE:** En production, ce bloc serait remplacé par le contenu de votre fichier `LoginPage.tsx`
      </p>

      {/* Bouton de Connexion Simulé pour le test d'intégration */}
      <button
        onClick={() => {
          // Simulation de succès de connexion
          const mockJwt = 'mock.jwt.token';
          const mockUser = { id: 1, email: 'utilisateur@test.com', username: 'testuser' };
          onSuccess(mockJwt, mockUser);
        }}
        className="px-6 py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors shadow-md"
      >
        Simuler la Connexion Réussie
      </button>

      <div className="mt-8 space-x-4">
        <button onClick={onNavigateToSignup} className="text-blue-500 hover:underline">Aller à l'Inscription</button>
        <button onClick={onBack} className="text-gray-500 hover:underline">Retour Accueil</button>
      </div>
    </div>
  );
};


// Composant du tableau de bord (Espace de stockage)
interface StoragePageProps {
  user: any;
  onLogout: () => void;
}
const StoragePage: React.FC<StoragePageProps> = ({ user, onLogout }) => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl p-8">
        <div className="flex justify-between items-center border-b pb-4 mb-6">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">
            Mon Espace Cloud
          </h1>
          <button
            onClick={onLogout}
            className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium shadow-md"
          >
            <Power className="w-5 h-5" />
            <span>Déconnexion</span>
          </button>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-400 p-4 rounded-lg mb-6">
          <p className="font-semibold text-emerald-800">
            Bienvenue, {user.username || user.email} !
          </p>
          <p className="text-sm text-emerald-700">
            Votre JWT est stocké localement. Vous avez accès à votre stockage.
          </p>
        </div>
        
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Mes Fichiers (Fonctionnalité à venir)</h2>
        <div className="h-64 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center text-gray-500">
          <Cloud className="w-8 h-8 mr-2" />
          Déposez vos fichiers ici pour les télécharger sur CloudStore Cameroun.
        </div>
      </div>
    </div>
  );
};


// --- TYPE DE PAGE ET COMPOSANT APP PRINCIPAL ---

type AppPage = 'home' | 'login' | 'signup' | 'storage';

// Définit la structure des données utilisateur après connexion
interface AuthState {
  jwt: string | null;
  user: any | null;
}

const App: React.FC = () => {
  const [page, setPage] = useState<AppPage>('home');
  const [authState, setAuthState] = useState<AuthState>({ jwt: null, user: null });
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Vérifie le statut d'authentification au chargement
  useEffect(() => {
    const storedJwt = localStorage.getItem('jwt');
    const storedUser = localStorage.getItem('user');

    if (storedJwt && storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setAuthState({ jwt: storedJwt, user });
        setPage('storage'); // Rediriger vers la page de stockage si déjà connecté
      } catch (e) {
        // En cas d'erreur de parsing ou de données invalides
        handleLogout();
      }
    }
  }, []);

  // Gère la connexion réussie depuis LoginPage
  const handleLoginSuccess = (jwt: string, user: any) => {
    localStorage.setItem('jwt', jwt);
    localStorage.setItem('user', JSON.stringify(user));
    setAuthState({ jwt, user });
    setPage('storage');
  };

  // Gère la déconnexion
  const handleLogout = () => {
    localStorage.removeItem('jwt');
    localStorage.removeItem('user');
    setAuthState({ jwt: null, user: null });
    setPage('home');
  };

  // Composant de l'accueil non connecté
  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-emerald-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg text-center bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-10 border border-white/30">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 mb-4 bg-gradient-to-br from-indigo-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-xl">
            <Cloud className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-emerald-600 bg-clip-text text-transparent">
            CloudStore Cameroun
          </h1>
          <p className="text-xl text-gray-600 mt-2">
            Votre solution de stockage sécurisé au Cameroun.
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => setPage('login')}
            className="w-full flex items-center justify-center space-x-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-6 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
          >
            <LogIn className="w-5 h-5" />
            <span>Se connecter</span>
          </button>
          <button
            onClick={() => setPage('signup')}
            className="w-full flex items-center justify-center space-x-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-4 px-6 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
          >
            <UserPlus className="w-5 h-5" />
            <span>Créer un compte gratuit</span>
          </button>
        </div>

        <div className="mt-8 p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center justify-center space-x-2 text-gray-700">
              <Gift className="w-4 h-4 text-emerald-500" />
              <span className="text-sm font-medium">5 Go de stockage gratuit offerts à l'inscription !</span>
            </div>
        </div>
      </div>
    </div>
  );

  // Barre de navigation pour l'espace de stockage
  const Navbar = () => (
    <nav className="bg-white shadow-md sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center space-x-2">
              <Cloud className="w-7 h-7 text-indigo-600" />
              <span className="text-xl font-bold text-gray-900">CloudStore</span>
            </div>
          </div>
          
          <div className="hidden sm:ml-6 sm:flex sm:items-center">
            <span className="text-sm text-gray-600 mr-4">
              Connecté en tant que: <strong className="font-semibold text-indigo-600">{authState.user?.username || authState.user?.email}</strong>
            </span>
            <button
              onClick={handleLogout}
              className="ml-4 flex items-center space-x-2 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-500 hover:bg-red-600 transition-colors"
            >
              <Power className="w-4 h-4" />
              <span>Déconnexion</span>
            </button>
          </div>
          
          {/* Mobile menu button */}
          <div className="-mr-2 flex items-center sm:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu panel */}
      {isMenuOpen && (
        <div className="sm:hidden absolute w-full bg-white shadow-xl">
          <div className="pt-2 pb-3 space-y-1 px-2">
            <div className="block px-3 py-2 rounded-md text-base font-medium text-gray-700">
              Connecté: {authState.user?.username || authState.user?.email}
            </div>
            <button
              onClick={handleLogout}
              className="w-full text-left flex items-center space-x-2 px-3 py-2 text-base font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200"
            >
              <Power className="w-5 h-5" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );

  // Rendu de la page courante
  let content;
  if (authState.jwt && authState.user) {
    // Si l'utilisateur est connecté, affiche l'espace de stockage
    content = <StoragePage user={authState.user} onLogout={handleLogout} />;
  } else {
    // Sinon, affiche les pages publiques
    switch (page) {
      case 'login':
        // NOTE: On utilise la prop onNavigateToSignup pour passer le contrôle à l'inscription
        content = (
          <LoginPage
            onBack={() => setPage('home')}
            onSuccess={handleLoginSuccess}
            onNavigateToSignup={() => setPage('signup')}
          />
        );
        break;
      case 'signup':
        // NOTE: La prop onLoginRedirect gère le retour à la page de connexion après inscription
        content = (
          <SignupPage
            onBack={() => setPage('home')}
            onSuccess={() => setPage('login')}
            onLoginRedirect={() => setPage('login')}
          />
        );
        break;
      case 'home':
      default:
        content = <HomePage />;
        break;
    }
  }

  return (
    <div className="App min-h-screen">
      {authState.jwt && <Navbar />}
      {content}
    </div>
  );
};

export default App;
