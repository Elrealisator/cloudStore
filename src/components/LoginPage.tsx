import React, { useState } from 'react';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Shield,
  ArrowLeft,
  Chrome,
  Facebook,
  LogIn,
  FileText, 
  Smartphone,
  CheckCircle,
  AlertCircle 
} from 'lucide-react';
import axios from 'axios';

interface LoginPageProps {
  onBack: () => void;
  onSuccess: (jwt: string, user: any) => void;
  onNavigateToSignup: () => void;
  // Ajout de la redirection pour le mot de passe oublié
  onForgotPasswordRedirect: () => void; 
}

const LoginPage: React.FC<LoginPageProps> = ({ onBack, onSuccess, onNavigateToSignup, onForgotPasswordRedirect }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [isTwoFactorRequired, setIsTwoFactorRequired] = useState(false);
  const [userIdFor2FA, setUserIdFor2FA] = useState<number | null>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // CORRECTION: Utilisation de l'URL fixe pour garantir la connexion dans cet environnement.
  // ATTENTION: Si vous testez sur mobile, remplacez 'localhost' par l'adresse IP de votre ordinateur !
  const STRAPI_API_URL = 'http://localhost:1337';

  // Gère les changements dans les champs du formulaire
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrorMessage('');
  };

  // Gère les changements pour le champ du code 2FA
  const handleTwoFactorCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTwoFactorCode(e.target.value);
    setErrorMessage('');
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setIsSubmitting(true);

    try {
      const response = await axios.post(`${STRAPI_API_URL}/api/auth/local`, {
        identifier: formData.email,
        password: formData.password,
      });

      // Assurez-vous que cette logique est prise en charge par votre contrôleur Strapi
      if (response.data.twoFactorRequired && response.data.user?.id) {
        setIsTwoFactorRequired(true);
        setUserIdFor2FA(response.data.user.id);
        setSuccessMessage('Un code de vérification a été envoyé à votre téléphone. Veuillez le saisir.');
      } else {
        const { jwt, user } = response.data;
        // La gestion du localStorage est correcte pour la pratique web standard
        localStorage.setItem('jwt', jwt);
        localStorage.setItem('user', JSON.stringify(user));

        setSuccessMessage('Connexion réussie ! Redirection...');
        setTimeout(() => {
          onSuccess(jwt, user);
        }, 1500);
      }

    } catch (error: any) {
      console.error('Erreur de connexion:', error.response || error);
      
      // Gestion des erreurs réseau
      if (axios.isAxiosError(error) && !error.response) {
         setErrorMessage("Erreur de connexion au serveur Strapi. Veuillez vous assurer que l'API est démarrée sur " + STRAPI_API_URL + " et que les règles CORS sont configurées correctement.");
      } else if (error.response && error.response.data && error.response.data.error) {
         // Gestion des erreurs spécifiques de Strapi
         const strapiError = error.response.data.error;
         setErrorMessage(strapiError.message || 'Identifiants incorrects ou une erreur est survenue.');
      } else {
        setErrorMessage('Une erreur inconnue est survenue. Veuillez réessayer.');
      }
      setIsSubmitting(false);
    }
  };

  const handleTwoFactorVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setIsSubmitting(true);

    if (!userIdFor2FA) {
      setErrorMessage('Une erreur est survenue, veuillez réessayer de vous connecter.');
      setIsSubmitting(false);
      return;
    }

    try {
      // Endpoint personnalisé de Strapi pour la 2FA
      const response = await axios.post(`${STRAPI_API_URL}/api/auth/two-factor-verify`, {
        userId: userIdFor2FA,
        code: twoFactorCode,
      });

      const { jwt, user } = response.data;
      localStorage.setItem('jwt', jwt);
      localStorage.setItem('user', JSON.stringify(user));

      setSuccessMessage('Code vérifié avec succès ! Redirection...');
      setTimeout(() => {
        onSuccess(jwt, user);
      }, 1500);

    } catch (error: any) {
      console.error('Erreur de vérification 2FA:', error.response || error);
      if (axios.isAxiosError(error) && !error.response) {
         setErrorMessage("Erreur de connexion au serveur Strapi. Assurez-vous que l'API est accessible.");
      } else if (error.response) {
        const strapiError = error.response.data.error;
        setErrorMessage(strapiError?.message || 'Code de vérification invalide ou expiré.');
      } else {
        setErrorMessage('Impossible de vérifier le code. Veuillez réessayer.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================================================
  // LOGIQUE DE CONNEXION SOCIALE MISE À JOUR
  // =========================================================================
  const handleSocialLogin = (provider: 'google' | 'facebook') => {
    setErrorMessage('');
    setSuccessMessage('Redirection vers le fournisseur de connexion...');

    // L'URL de redirection est fixée par Strapi et utilise l'URL de base.
    // Ex: http://localhost:1337/api/connect/google
    const redirectUrl = `${STRAPI_API_URL}/api/connect/${provider}`;
    
    // Redirection immédiate
    window.location.href = redirectUrl;
  };
  // =========================================================================

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 bg-emerald-500 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-blue-500 rounded-full blur-2xl"></div>
        <div className="absolute bottom-32 left-1/3 w-40 h-40 bg-purple-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-6 flex items-center space-x-2 text-gray-600 hover:text-emerald-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Retour à l'accueil</span>
        </button>

        {/* Main Card */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                <FileText className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                  CloudStore Cameroun
                </h1>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Connectez-vous à votre compte
            </h2>
            <p className="text-gray-600">
              Accédez à vos fichiers sécurisés partout, tout le temps.
            </p>
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-3 mb-6">
            <button
              // Changement de l'appel pour utiliser le provider 'google' pour Strapi
              onClick={() => handleSocialLogin('google')}
              className="w-full flex items-center justify-center space-x-3 bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 font-medium py-3 px-4 rounded-xl transition-all hover:shadow-md"
            >
              <Chrome className="w-5 h-5 text-blue-500" />
              <span>Se connecter avec Google</span>
            </button>
            <button
              // Changement de l'appel pour utiliser le provider 'facebook' pour Strapi
              onClick={() => handleSocialLogin('facebook')}
              className="w-full flex items-center justify-center space-x-3 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-xl transition-all hover:shadow-md"
            >
              <Facebook className="w-5 h-5" />
              <span>Se connecter avec Facebook</span>
            </button>
          </div>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">ou avec votre email</span>
            </div>
          </div>

          {/* Messages (Error/Success) */}
          {errorMessage && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-4 flex items-center space-x-2 animate-fadeIn">
              <AlertCircle className="w-5 h-5" />
              <p className="text-sm font-medium">{errorMessage}</p>
            </div>
          )}
          {successMessage && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl mb-4 flex items-center space-x-2 animate-fadeIn">
              <CheckCircle className="w-5 h-5" />
              <p className="text-sm font-medium">{successMessage}</p>
            </div>
          )}

          {/* Formulaires Conditionnels (Connexion ou 2FA) */}
          {!isTwoFactorRequired ? (
            // --- Formulaire de Connexion Email/Mot de passe ---
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Adresse email *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Mot de passe *
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    placeholder="Votre mot de passe"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                <div className="text-right mt-2">
                  {/* CORRECTION: Utilisation du prop pour la navigation */}
                  <button onClick={onForgotPasswordRedirect} type="button" className="text-sm text-emerald-600 hover:text-emerald-700 underline">
                    Mot de passe oublié ?
                  </button>
                </div>
              </div>

              {/* Submit Button for Login */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-[1.02] disabled:scale-100 shadow-lg hover:shadow-xl disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Connexion en cours...</span>
                  </>
                ) : (
                  <>
                    <LogIn className="w-5 h-5" />
                    <span>Se connecter</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            // --- Formulaire de Vérification 2FA ---
            <form onSubmit={handleTwoFactorVerify} className="space-y-5">
              <div>
                <label htmlFor="twoFactorCode" className="block text-sm font-medium text-gray-700 mb-2">
                  Code de Vérification SMS *
                </label>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text" 
                    id="twoFactorCode"
                    name="twoFactorCode"
                    required
                    value={twoFactorCode}
                    onChange={handleTwoFactorCodeChange}
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    placeholder="Entrez le code reçu par SMS"
                    maxLength={6}
                  />
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Un code a été envoyé au numéro de téléphone associé à votre compte.
                </p>
              </div>

              {/* Submit Button for 2FA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-[1.02] disabled:scale-100 shadow-lg hover:shadow-xl disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Vérification en cours...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>Vérifier le code</span>
                  </>
                )}
              </button>
              {/* Option pour renvoyer le code (utilise un message au lieu d'une alerte) */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setSuccessMessage('Si le code n\'arrive pas, vérifiez votre numéro ou contactez le support.')}
                  className="text-sm text-emerald-600 hover:text-emerald-700 underline mt-2"
                >
                  Renvoyer le code
                </button>
              </div>
            </form>
          )}

          {/* Security Features */}
          <div className="mt-6 p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center space-x-2 text-gray-700 mb-2">
              <Shield className="w-4 h-4 text-emerald-500" />
              <span className="text-sm font-medium">Votre connexion est sécurisée</span>
            </div>
            <ul className="text-xs text-gray-600 space-y-1">
              <li>• Protection par authentification à deux facteurs (2FA)</li>
              <li>• Surveillance des activités suspectes 24/7</li>
              <li>• Conforme aux normes de sécurité internationales</li>
            </ul>
          </div>

          {/* Signup Link */}
          <div className="text-center mt-6 pt-6 border-t border-gray-200">
            <p className="text-gray-600">
              Pas encore de compte ?{' '}
              <button
                onClick={onNavigateToSignup}
                className="text-emerald-600 hover:text-emerald-700 font-medium underline"
              >
                Inscrivez-vous gratuitement
              </button>
            </p>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Shield className="w-4 h-4 text-blue-500" />
              <span>Protection avancée</span>
            </div>
            <div className="flex items-center space-x-1">
              <LogIn className="w-4 h-4 text-emerald-500" />
              <span>Accès immédiat</span>
            </div>
            <div className="flex items-center space-x-1">
              <Chrome className="w-4 h-4 text-red-500" />
              <span>Connexion rapide</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
