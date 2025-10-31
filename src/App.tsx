import React, { useState, useEffect, useRef } from 'react';
import {
  Users, Shield, Smartphone, Star, MapPin, Phone, Mail, MessageCircle, Send,
  CheckCircle, Clock, Award, FileText, Chrome, Facebook, LogIn, Gift, Bot,
  Menu, X, Server, Crown, ChevronLeft, ChevronRight
} from 'lucide-react';
import SignupPage from './components/SignupPage';
import LoginPage from './components/LoginPage';
import PaymentPage from './components/PaymentPage';
import Dashboard from './components/Dashboard';
import AdminPanel from './components/AdminPanel';
import ChatbotButton from './components/ChatbotButton';
import ChatbotComponent from './components/ChatbotComponent';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'signup' | 'payment' | 'dashboard' | 'admin' | 'login'>('home');
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false); // État pour le chatbot

  const staticHeroImage = 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1';

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    console.log('Formulaire de contact soumis:', contactForm);
    setTimeout(() => setIsSubmitted(false), 3000);
    setContactForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const plans = [
    {
      name: 'Essentiel',
      tagline: 'Découvrez notre service',
      storage: '5 Go',
      price: 0,
      features: ['5 Go de stockage', 'Accès Standard', '1 utilisateur']
    },
    {
      name: 'Standard',
      tagline: 'Pour vos besoins personnels',
      storage: '50 Go',
      price: 1500,
      features: ['50 Go de stockage', 'Accès HD', 'Jusqu\'à 2 utilisateurs']
    },
    {
      name: 'Premium',
      tagline: 'Partagez avec votre famille',
      storage: '100 Go',
      price: 3000,
      features: ['100 Go de stockage', 'Accès Full HD', 'Jusqu\'à 5 utilisateurs']
    },
    {
      name: 'Professionnel',
      tagline: 'La solution complète pour pros',
      storage: '500 Go',
      price: 7500,
      isPopular: true,
      features: ['500 Go de stockage', 'Accès Ultra HD 4K', 'Jusqu\'à 10 utilisateurs', 'Support Dédié']
    },
    {
      name: 'Entreprise',
      tagline: 'Pour les grandes équipes et entreprises',
      storage: '2 To',
      price: 20000,
      features: ['2 To de stockage', 'Accès Illimité', 'Utilisateurs illimités', 'Fonctionnalités avancées']
    }
  ];

  const handlePlanSelect = (plan: any) => {
    if (plan.price === 0) {
      setCurrentPage('signup');
    } else {
      setSelectedPlan(plan);
      setCurrentPage('payment');
    }
  };

  const handlePaymentSuccess = () => {
    const newUser = {
      name: 'Utilisateur Payant',
      email: user?.email || 'user@premium.com',
      plan: selectedPlan?.name || 'Inconnu',
      storageUsed: 0.5,
      storageTotal: selectedPlan?.storage === '5 Go' ? 5 :
                    selectedPlan?.storage === '50 Go' ? 50 :
                    selectedPlan?.storage === '100 Go' ? 100 :
                    selectedPlan?.storage === '500 Go' ? 500 : 2000
    };
    setUser(newUser);
    localStorage.setItem('cloudStoreUser', JSON.stringify(newUser));
    setCurrentPage('dashboard');
  };

  const handleAuthSuccess = (email: string) => {
    const userPlan = plans.find(p => p.name === 'Essentiel') || plans[0];
    const newUser = {
      name: 'Nouvel Utilisateur',
      email: email,
      plan: userPlan.name,
      storageUsed: 0,
      storageTotal: userPlan.storage === '5 Go' ? 5 : 0
    };
    setUser(newUser);
    localStorage.setItem('cloudStoreUser', JSON.stringify(newUser));
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('cloudStoreUser');
    setCurrentPage('home');
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const storedUser = localStorage.getItem('cloudStoreUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const plansContainerRef = useRef<HTMLDivElement>(null);

  const scrollPlans = (direction: 'left' | 'right') => {
    if (plansContainerRef.current) {
      const scrollAmount = 320; // Largeur d'une carte + gap approximatif
      if (direction === 'left') {
        plansContainerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        plansContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  const testimonials = [
    {
      name: "Franck SOUOP",
      role: "Directeur AGRO-R, Entreprise Douala",
      content: "CloudStore Cameroun a révolutionné notre gestion documentaire. Fini les documents perdus ! L'équipe de Divant est très professionnelle.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
      name: "clovis WETE",
      role: "Dounier & Transitaire",
      content: "Parfait pour sauvegarder mes photos de mariage. Le paiement Orange Money est très pratique. Service client réactif !",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
      name: "Famille TCHUISSEU",
      role: "Utilisateurs Famille",
      content: "Nos souvenirs de famille sont en sécurité. Interface simple, même ma grand-mère arrive à l'utiliser ! Merci CloudStore.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit:crop"
    },
    {
      name: "ing. Jamie ross",
      role: "data analyste",
      content: "Stockage sécurisé pour nos dossiers patients. Conformité RGPD respectée. Une solution professionnelle made in Cameroun !",
      rating: 5,
      avatar: "https://images.pexels.com/photos/612999/pexels-photo-612999.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit:crop"
    }
  ];

  // --- Logique de Routage des Pages ---
  if (currentPage === 'signup') {
    return (
      <SignupPage
        onBack={() => setCurrentPage('home')}
        onSuccess={handleAuthSuccess}
        onNavigateToLogin={() => setCurrentPage('login')}
      />
    );
  }

  if (currentPage === 'login') {
    return (
      <LoginPage
        onBack={() => setCurrentPage('home')}
        onSuccess={handleAuthSuccess}
        onNavigateToSignup={() => setCurrentPage('signup')}
      />
    );
  }

  if (currentPage === 'payment' && selectedPlan) {
    return (
      <PaymentPage
        plan={selectedPlan}
        onBack={() => setCurrentPage('home')}
        onSuccess={handlePaymentSuccess}
      />
    );
  }

  if (currentPage === 'dashboard' && user) {
    return (
      <Dashboard
        user={user}
        onLogout={handleLogout}
      />
    );
  }

  if (currentPage === 'admin') {
    return <AdminPanel onBack={() => setCurrentPage('home')} />;
  }

  // --- Rendu de la Page d'Accueil (Home) ---
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo et titre du site */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                  CloudStore Cameroun
                </h1>
                <p className="text-xs text-gray-500">Stockage Cloud Intelligent</p>
              </div>
            </div>

            {/* Navigation de bureau (cachée sur mobile) */}
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">Fonctionnalités</a>
              <a href="#plans" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">Tarifs</a>
              <a href="#testimonials" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">Témoignages</a>
              <a href="#contact" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">Contact</a>
              <button
                onClick={() => setCurrentPage('admin')}
                className="text-gray-600 hover:text-purple-600 transition-colors font-medium"
              >
                Admin
              </button>
              {/* Liens de connexion/déconnexion pour le bureau */}
              {user ? (
                <button
                  onClick={handleLogout}
                  className="text-gray-600 hover:text-red-600 transition-colors font-medium"
                >
                  Déconnexion ({user.email.split('@')[0]})
                </button>
              ) : (
                <>
                  <button
                    onClick={() => { setCurrentPage('signup'); }}
                    className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
                  >
                    S'inscrire
                  </button>
                  <button
                    onClick={() => { setCurrentPage('login'); }}
                    className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
                  >
                    Se connecter
                  </button>
                </>
              )}
            </nav>

            {/* Bouton du menu mobile (visible uniquement sur mobile) */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-600 hover:text-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-md p-2 transition-colors"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Panneau du menu mobile (visible uniquement sur mobile, glisse depuis la droite) */}
        {isMobileMenuOpen && (
          <>
            {/* Overlay sombre derrière le menu */}
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            ></div>

            {/* Le conteneur du menu mobile lui-même */}
            <div
              className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out flex flex-col
                ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
              `}
            >
              {/* En-tête du menu mobile avec le logo "Serveur" */}
              <div className="bg-gradient-to-br from-emerald-500 to-blue-500 p-6 flex items-center justify-center space-x-3 shadow-md">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                  <Server className="w-7 h-7 text-emerald-600" />
                </div>
                <h2 className="text-xl font-bold text-white">CloudStore</h2>
              </div>

              {/* Contenu de la navigation mobile */}
              <nav className="flex-1 overflow-y-auto py-4">
                {user ? (
                  // Contenu du menu si l'utilisateur est connecté
                  <>
                    <div className="px-4 py-3 border-b border-gray-200 mb-2">
                        <p className="text-sm font-semibold text-gray-900">
                            {user.name || 'Utilisateur'}
                        </p>
                        <p className="text-xs text-gray-600 break-words">
                            {user.email}
                        </p>
                    </div>
                    <a
                      href="#features"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => { setCurrentPage('home'); setIsMobileMenuOpen(false); }}
                    >
                      Fonctionnalités
                    </a>
                    <a
                      href="#plans"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => { setCurrentPage('home'); setIsMobileMenuOpen(false); }}
                    >
                      Tarifs
                    </a>
                    <a
                      href="#testimonials"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => { setCurrentPage('home'); setIsMobileMenuOpen(false); }}
                    >
                      Témoignages
                    </a>
                    <a
                      href="#contact"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => { setCurrentPage('home'); setIsMobileMenuOpen(false); }}
                    >
                      Contact
                    </a>
                    <div className="border-t border-gray-200 my-1"></div>
                    <button
                      onClick={() => { setCurrentPage('dashboard'); setIsMobileMenuOpen(false); }}
                      className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Mon Tableau de Bord
                    </button>
                    <button
                      onClick={() => { setCurrentPage('admin'); setIsMobileMenuOpen(false); }}
                      className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Panel Admin
                    </button>
                    <div className="border-t border-gray-200 my-1"></div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                    >
                      Déconnexion
                    </button>
                  </>
                ) : (
                  // Contenu du menu si l'utilisateur n'est PAS connecté
                  <>
                    <a
                      href="#features"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => { setCurrentPage('home'); setIsMobileMenuOpen(false); }}
                    >
                      Fonctionnalités
                    </a>
                    <a
                      href="#plans"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => { setCurrentPage('home'); setIsMobileMenuOpen(false); }}
                    >
                      Tarifs
                    </a>
                    <a
                      href="#testimonials"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => { setCurrentPage('home'); setIsMobileMenuOpen(false); }}
                    >
                      Témoignages
                    </a>
                    <a
                      href="#contact"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => { setCurrentPage('home'); setIsMobileMenuOpen(false); }}
                    >
                      Contact
                    </a>
                    <div className="border-t border-gray-200 my-1"></div>
                    <button
                      onClick={() => { setCurrentPage('signup'); setIsMobileMenuOpen(false); }}
                      className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      S'inscrire
                    </button>
                    <button
                      onClick={() => { setCurrentPage('login'); setIsMobileMenuOpen(false); }}
                      className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Se connecter
                    </button>
                  </>
                )}
              </nav>

              {/* Bouton de fermeture en bas du menu */}
              <div className="p-4 border-t border-gray-200">
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full bg-gray-100 text-gray-700 hover:bg-gray-200 py-2 rounded-lg font-medium transition-colors"
                >
                  Fermer le menu
                </button>
              </div>
            </div>
          </>
        )}
      </header>

      {/* Hero Section - Static Image */}
      <section className="relative overflow-hidden py-20 lg:py-32 text-center h-[500px] flex items-center justify-center"
        style={{ backgroundImage: `url("${staticHeroImage}")`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        {/* Overlay sombre pour améliorer la lisibilité du texte */}
        <div className="absolute inset-0 bg-black opacity-60"></div>
        {/* Contenu du texte de la section Hero */}
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 animate-fade-in-up">
            Votre Nuage. <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">Vos Données.</span> Partout au Cameroun.
          </h2>
          <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto animate-fade-in-up delay-100">
            Stockage cloud sécurisé, intelligent et local pour toutes vos données. Accédez à vos fichiers, photos et vidéos depuis n'importe où.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 animate-fade-in-up delay-200">
            <button
              onClick={() => handlePlanSelect(plans[0])} // Selects the "Essentiel" plan (0 XAF)
              className="bg-emerald-500 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-emerald-600 transition-colors shadow-lg transform hover:scale-105"
            >
              Démarrer Gratuitement
            </button>
            <a
              href="#plans"
              className="bg-white text-emerald-600 px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg transform hover:scale-105"
            >
              Voir les Forfaits
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-900 mb-12">
            Des Fonctionnalités <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">Innovantes</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            <div className="bg-gray-50 p-6 sm:p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
              <div className="text-emerald-500 mb-4 text-center">
                <Users className="w-10 h-10 sm:w-12 sm:h-12 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-center mb-3">Partage Facile et Sécurisé</h3>
              <p className="text-gray-600 text-center text-sm sm:text-base">Partagez vos fichiers et dossiers avec vos amis, votre famille ou vos collègues en toute sécurité. Gérez les permissions d'accès en un clic.</p>
            </div>
            <div className="bg-gray-50 p-6 sm:p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
              <div className="text-emerald-500 mb-4 text-center">
                <Shield className="w-10 h-10 sm:w-12 sm:h-12 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-center mb-3">Sécurité et Confidentialité</h3>
              <p className="text-gray-600 text-center text-sm sm:text-base">Vos données sont protégées par un cryptage de pointe et stockées sur des serveurs sécurisés au Cameroun, garantissant confidentialité et conformité.</p>
            </div>
            <div className="bg-gray-50 p-6 sm:p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
              <div className="text-emerald-500 mb-4 text-center">
                <Smartphone className="w-10 h-10 sm:w-12 sm:h-12 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-center mb-3">Accès Partout, Tout le Temps</h3>
              <p className="text-gray-600 text-center text-sm sm:text-base">Accédez à vos fichiers depuis n'importe quel appareil – smartphone, tablette, ou ordinateur. Synchronisation automatique et accès hors ligne.</p>
            </div>
            <div className="bg-gray-50 p-6 sm:p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
              <div className="text-emerald-500 mb-4 text-center">
                <Star className="w-10 h-10 sm:w-12 sm:h-12 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-center mb-3">Interface Intuitive</h3>
              <p className="text-gray-600 text-center text-sm sm:text-base">Naviguez facilement grâce à une interface utilisateur épurée et conviviale. Téléchargez, organisez et retrouvez vos fichiers sans effort.</p>
            </div>
            <div className="bg-gray-50 p-6 sm:p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
              <div className="text-emerald-500 mb-4 text-center">
                <Award className="w-10 h-10 sm:w-12 sm:h-12 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-center mb-3">Support Client Local</h3>
              <p className="text-gray-600 text-center text-sm sm:text-base">Bénéficiez d'un support client réactif et local, disponible pour vous aider en français ou en anglais, à tout moment.</p>
            </div>
            <div className="bg-gray-50 p-6 sm:p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
              <div className="text-emerald-500 mb-4 text-center">
                <Clock className="w-10 h-10 sm:w-12 sm:h-12 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-center mb-3">Sauvegarde Automatique</h3>
              <p className="text-gray-600 text-center text-sm sm:text-base">Ne craignez plus de perdre vos données. CloudStore Cameroun assure des sauvegardes régulières et automatiques de tous vos fichiers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section - Site Theme with horizontal scroll */}
      <section id="plans" className="py-20 bg-gradient-to-br from-emerald-50 to-blue-50 text-gray-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-12 text-gray-900">
            Nos Forfaits. <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">Simplicité & Puissance.</span>
          </h2>

          {/* Wrapper for scrollable plans and navigation buttons */}
          <div className="relative flex items-center justify-center">
            {/* Left Scroll Button */}
            <button
              onClick={() => scrollPlans('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-emerald-600 bg-opacity-75 hover:bg-opacity-100 text-white p-3 rounded-full shadow-lg transition-colors hidden lg:block"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Plans Container - Scrollable */}
            <div
              ref={plansContainerRef}
              className="flex overflow-x-auto lg:overflow-hidden snap-x snap-mandatory scroll-smooth pb-4 px-4 lg:px-0 custom-scrollbar"
              style={{
                WebkitOverflowScrolling: 'touch',
                scrollSnapType: 'x mandatory'
              }}
            >
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`flex-none w-[300px] md:w-[320px] bg-white p-6 sm:p-8 rounded-lg shadow-xl flex flex-col justify-between mx-3 transform hover:scale-105 transition-transform duration-300 relative snap-center
                    ${plan.isPopular ? 'border-4 border-emerald-500 shadow-emerald-500/30' : 'border-2 border-gray-200 hover:border-emerald-400'}
                  `}
                >
                  {plan.isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-md">
                      <Crown className="inline-block w-4 h-4 mr-1 mb-0.5" /> Le Plus Populaire
                    </div>
                  )}
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-sm text-gray-600 mb-4">{plan.tagline}</p>
                    <div className="my-6">
                      <p className="text-5xl font-extrabold text-emerald-600 mb-1">
                        {plan.price === 0 ? 'Gratuit' : `${plan.price.toLocaleString('fr-CM')}`}
                      </p>
                      {plan.price !== 0 && (
                        <p className="text-lg text-gray-500">XAF/mois</p>
                      )}
                    </div>
                    <ul className="space-y-3 mb-8 text-left">
                      <li className="flex items-center text-gray-700">
                        <CheckCircle className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0" />
                        <span className="font-semibold">{plan.storage}</span> de stockage
                      </li>
                      {plan.features.slice(1).map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <CheckCircle className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => handlePlanSelect(plan)}
                    className={`w-full py-3 rounded-lg font-bold text-lg transition-colors
                      ${plan.price === 0
                        ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                        : 'bg-emerald-600 text-white hover:bg-emerald-700'
                      }
                    `}
                  >
                    {plan.price === 0 ? "Commencer Gratuitement" : "S'abonner"}
                  </button>
                </div>
              ))}
            </div>

            {/* Right Scroll Button */}
            <button
              onClick={() => scrollPlans('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-emerald-600 bg-opacity-75 hover:bg-opacity-100 text-white p-3 rounded-full shadow-lg transition-colors hidden lg:block"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          <p className="text-center text-gray-600 mt-8 text-sm">
            <span className="lg:hidden">Faites défiler horizontalement pour voir plus de forfaits.</span>
            <span className="hidden lg:inline">Utilisez les flèches pour naviguer entre les forfaits.</span>
          </p>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-900 mb-12">
            Ce que disent nos <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">Clients Satisfaits</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-md flex flex-col items-center text-center">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full mb-4 object-cover border-4 border-emerald-300"
                />
                <p className="text-lg font-semibold text-gray-800 mb-2">{testimonial.name}</p>
                <p className="text-sm text-gray-500 mb-4">{testimonial.role}</p>
                <div className="flex mb-4">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-700 italic text-sm sm:text-base">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-emerald-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-900 mb-12">
            Contactez-nous <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">Directement</span>
          </h2>
          <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
            {/* Contact Info */}
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Informations de Contact</h3>
              <ul className="space-y-4 text-gray-700 text-sm sm:text-base">
                <li className="flex items-start">
                  <MapPin className="w-6 h-6 text-emerald-500 mr-3 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">Adresse:</span> Douala, Cameroun
                  </div>
                </li>
                <li className="flex items-start">
                  <Phone className="w-6 h-6 text-emerald-500 mr-3 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">Téléphone:</span> +237 6XX XXX XXX
                  </div>
                </li>
                <li className="flex items-start">
                  <Mail className="w-6 h-6 text-emerald-500 mr-3 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">Email:</span> contact@cloudstorecm.com
                  </div>
                </li>
              </ul>
              <div className="mt-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Suivez-nous</h4>
                <div className="flex space-x-4">
                  <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600 transition-colors">
                    <Facebook className="w-7 h-7" />
                  </a>
                  <a href="https://www.google.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-600 transition-colors">
                    <Chrome className="w-7 h-7" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Envoyez-nous un message</h3>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Votre message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-emerald-600 text-white py-3 rounded-md font-semibold hover:bg-emerald-700 transition-colors transform hover:scale-105 flex items-center justify-center space-x-2"
                disabled={isSubmitted}
              >
                <Send className="w-5 h-5" />
                <span>{isSubmitted ? 'Message envoyé !' : 'Envoyer le message'}</span>
              </button>
              {isSubmitted && (
                <p className="text-center text-sm text-emerald-600 mt-2">Nous avons bien reçu votre message. Merci !</p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-emerald-400">CloudStore Cameroun</h3>
              <p className="text-gray-400 text-sm">
                Votre solution de stockage cloud sécurisée et locale.
                Accédez à vos données partout, tout le temps, en toute confiance.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-emerald-400">Liens Rapides</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="text-gray-400 hover:text-white transition-colors">Fonctionnalités</a></li>
                <li><a href="#plans" className="text-gray-400 hover:text-white transition-colors">Tarifs</a></li>
                <li><a href="#testimonials" className="text-gray-400 hover:text-white transition-colors">Témoignages</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
                {user ? (
                  <>
                    <li>
                      <button
                        onClick={() => setCurrentPage('dashboard')}
                        className="text-gray-400 hover:text-white transition-colors block text-left w-full"
                      >
                        Mon Tableau de Bord
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={handleLogout}
                        className="text-gray-400 hover:text-red-400 transition-colors block text-left w-full"
                      >
                        Déconnexion
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <button
                        onClick={() => setCurrentPage('signup')}
                        className="text-gray-400 hover:text-white transition-colors block text-left w-full"
                      >
                        S'inscrire
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => setCurrentPage('login')}
                        className="text-gray-400 hover:text-white transition-colors block text-left w-full"
                      >
                        Se connecter
                      </button>
                    </li>
                  </>
                )}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-emerald-400">Restons Connectés</h3>
              <p className="text-gray-400 text-sm">Abonnez-vous à notre newsletter pour les dernières mises à jour.</p>
              <div className="flex mt-4">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="p-3 rounded-l-md flex-grow bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500"
                />
                <button className="bg-emerald-600 text-white p-3 rounded-r-md hover:bg-emerald-700 transition-colors">
                  S'abonner
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} CloudStore Cameroun. Tous droits réservés. Propulsé par Divant.
          </div>
        </div>
      </footer>

      {/* Bouton du Chatbot */}
      <ChatbotButton
        onClick={() => setIsChatbotOpen(!isChatbotOpen)}
        isOpen={isChatbotOpen}
      />

      {/* Composant du Chatbot (affiché conditionnellement) */}
      {isChatbotOpen && (
        <ChatbotComponent
          onClose={() => setIsChatbotOpen(false)}
        />
      )}
    </div>
  );
}

export default App;