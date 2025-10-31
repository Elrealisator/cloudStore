import React, { useState } from 'react';
import {
  FileText,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Gift,
  Shield,
  CheckCircle,
  ArrowLeft,
  Chrome,
  Facebook,
  AlertCircle // Ajout de l'icône pour les erreurs
} from 'lucide-react';
import axios from 'axios'; // Import de Axios pour les requêtes HTTP

interface SignupPageProps {
  onBack: () => void;
  // onSuccess peut être utilisé pour notifier le composant parent qu'une inscription a réussi.
  onSuccess: () => void;
  // onLoginRedirect est utilisé pour rediriger l'utilisateur vers la page de connexion après l'inscription.
  onLoginRedirect: () => void;
}

const SignupPage: React.FC<SignupPageProps> = ({ onBack, onSuccess, onLoginRedirect }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    // Le champ 'phone' est ici pour la 2FA future.
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState(''); // État pour gérer les messages d'erreur
  const [successMessage, setSuccessMessage] = useState(''); // État pour gérer les messages de succès

  // URL de base de votre API Strapi.
  // URL par défaut pour garantir que le composant fonctionne sans erreur d'environnement.
  const STRAPI_API_URL = 'http://localhost:1337/api';

  // Gère les changements dans les champs du formulaire
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Effacer les messages dès que l'utilisateur commence à taper à nouveau
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(''); // Réinitialiser les erreurs précédentes
    setSuccessMessage(''); // Réinitialiser les messages de succès précédents

    // --- Validation Frontend ---
    if (formData.password !== formData.confirmPassword) {
      setErrorMessage('Les mots de passe ne correspondent pas.');
      return;
    }
    if (!acceptTerms) {
      setErrorMessage('Vous devez accepter les conditions d\'utilisation et la politique de confidentialité.');
      return;
    }
    if (formData.password.length < 6) { // Strapi par défaut requiert 6 caractères min
        setErrorMessage('Le mot de passe doit contenir au moins 6 caractères.');
        return;
    }
    // Note: Le champ téléphone (optionnel) n'est pas vérifié ici.

    setIsSubmitting(true);

    try {
      // ÉTAPE 1 : PRÉPARATION DES DONNÉES ET INSCRIPTION MINIMALE

      // CORRECTION: Extraction de la partie avant le '@' pour le nom d'utilisateur
      const email = formData.email;
      const usernameFromEmail = email.includes('@') ? email.split('@')[0] : email;

      const registerPayload = {
        username: usernameFromEmail, // <-- Utilisation du nom d'utilisateur extrait
        email: formData.email,
        password: formData.password,
      };

      const response1 = await axios.post(`${STRAPI_API_URL}/auth/local/register`, registerPayload);

      if (response1.status !== 200) {
        // Cette erreur est capturée par le bloc catch, mais c'est une sécurité
        throw new Error('Inscription initiale échouée.');
      }

      // Récupérer le JWT et l'ID utilisateur
      const { jwt, user } = response1.data; 

      // ÉTAPE 2 : MISE À JOUR DES CHAMPS PERSONNALISÉS (prenom, nom, telephone)
      const updatePayload = {
        // Mappage des champs Front-end vers les champs Back-end de Strapi
        prenom: formData.firstName,
        nom: formData.lastName,
        telephone: formData.phone,
      };

      // Requête PUT pour mettre à jour l'utilisateur (nécessite le JWT)
      const response2 = await axios.put(`${STRAPI_API_URL}/users/${user.id}`, updatePayload, {
        headers: {
            Authorization: `Bearer ${jwt}`,
        },
      });

      if (response2.status === 200) {
        // Inscription ET mise à jour réussies.
        setSuccessMessage('Compte créé et détails enregistrés avec succès ! Vous serez redirigé vers la page de connexion dans quelques secondes.');
        
        // Redirige l'utilisateur vers la page de connexion après un court délai.
        setTimeout(() => {
          onLoginRedirect(); // Redirige l'utilisateur vers la page de connexion
          onSuccess(); // Signale que l'opération est un succès au composant parent
        }, 3000); // Redirection après 3 secondes

      } else {
        // Si l'inscription a marché (Étape 1) mais la mise à jour échoue (Étape 2)
        setErrorMessage('Inscription réussie, mais échec de l\'enregistrement des informations supplémentaires. Veuillez vous connecter et mettre à jour votre profil.');
      }

    } catch (error: any) {
      // Gérer les erreurs de l'API Strapi (ex: email déjà pris, validation échouée)
      console.error('Erreur d\'inscription:', error);

      if (error.response) {
        // L'API Strapi a répondu avec un statut d'erreur (ex: 400 Bad Request)
        const strapiError = error.response.data.error;
        if (strapiError && strapiError.message) {
          // Afficher le message d'erreur spécifique de Strapi
          setErrorMessage(strapiError.message);
        } else {
          // Message d'erreur générique si le message spécifique n'est pas trouvé
          setErrorMessage('Une erreur est survenue lors de l\'inscription. Veuillez vérifier vos informations.');
        }
      } else if (error.request) {
        // La requête a été faite mais aucune réponse n'a été reçue (ex: serveur Strapi non démarré)
        setErrorMessage('Impossible de se connecter au serveur Strapi. Veuillez vérifier que le backend est démarré et que CORS est bien configuré (localhost:3000 autorisé).');
      } else {
        // Autre chose s'est produite lors de la configuration de la requête
        setErrorMessage('Une erreur inattendue est survenue. Veuillez vérifier votre connexion internet.');
      }
    } finally {
      setIsSubmitting(false); // Arrêter l'indicateur de chargement, que ce soit un succès ou un échec
    }
  };

  const handleSocialSignup = (provider: 'Google' | 'Facebook') => {
    // Redirige l'utilisateur vers l'endpoint d'authentification sociale de Strapi.
    // Utilisation de l'URL sans le /api pour la connexion sociale.
    const baseUrl = STRAPI_API_URL.replace('/api', '');
    window.location.href = `${baseUrl}/connect/${provider.toLowerCase()}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 bg-emerald-500 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-blue-500 rounded-full blur-2xl"></div>
        <div className="absolute bottom-32 left-1/3 w-40 h-40 bg-purple-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-md">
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
              Créez votre compte
            </h2>
            <p className="text-gray-600 mb-4">
              Rejoignez la communauté et profitez de votre stockage sécurisé
            </p>

            {/* Free Storage Offer */}
            <div className="bg-gradient-to-r from-emerald-100 to-blue-100 border border-emerald-200 rounded-2xl p-4 mb-6">
              <div className="flex items-center justify-center space-x-2 text-emerald-700">
                <Gift className="w-5 h-5" />
                <span className="font-semibold">5 Go de stockage gratuit offerts !</span>
              </div>
              <p className="text-sm text-emerald-600 mt-1">
                Aucune carte bancaire requise • Activation immédiate
              </p>
            </div>
          </div>

          {/* Social Signup Buttons */}
          <div className="space-y-3 mb-6">
            <button
              onClick={() => handleSocialSignup('Google')}
              className="w-full flex items-center justify-center space-x-3 bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 font-medium py-3 px-4 rounded-xl transition-all hover:shadow-md"
            >
              <Chrome className="w-5 h-5 text-blue-500" />
              <span>Continuer avec Google</span>
            </button>
            <button
              onClick={() => handleSocialSignup('Facebook')}
              className="w-full flex items-center justify-center space-x-3 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-xl transition-all hover:shadow-md"
            >
              <Facebook className="w-5 h-5" />
              <span>Continuer avec Facebook</span>
            </button>
          </div>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">ou créez un compte</span>
            </div>
          </div>

          {/* Error Message Display */}
          {errorMessage && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-4 flex items-center space-x-2 animate-fadeIn">
              <AlertCircle className="w-5 h-5" />
              <p className="text-sm font-medium">{errorMessage}</p>
            </div>
          )}

          {/* Success Message Display */}
          {successMessage && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl mb-4 flex items-center space-x-2 animate-fadeIn">
              <CheckCircle className="w-5 h-5" />
              <p className="text-sm font-medium">{successMessage}</p>
            </div>
          )}

          {/* Signup Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Fields (firstName, lastName) - Note: Strapi's default register doesn't use these directly. */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                  Prénom *
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  placeholder="Votre prénom"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                  Nom *
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  placeholder="Votre nom"
                />
              </div>
            </div>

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

            {/* Phone Field - Note: Strapi's default register doesn't use this directly. */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                Téléphone (optionnel)
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                placeholder="+237 6XX XXX XXX"
              />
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
                  placeholder="Minimum 6 caractères" // Mis à jour pour Strapi par défaut
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password Field */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                Confirmer le mot de passe *
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  placeholder="Répétez votre mot de passe"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                id="terms"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="mt-1 w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                required
              />
              <label htmlFor="terms" className="text-sm text-gray-600">
                J'accepte les{' '}
                <a href="#" className="text-emerald-600 hover:text-emerald-700 underline">
                  conditions d'utilisation
                </a>{' '}
                et la{' '}
                <a href="#" className="text-emerald-600 hover:text-emerald-700 underline">
                  politique de confidentialité
                </a>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !acceptTerms}
              className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-[1.02] disabled:scale-100 shadow-lg hover:shadow-xl disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Création en cours...</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-5 h-5" />
                  <span>Créer mon compte gratuit</span>
                </>
              )}
            </button>
          </form>

          {/* Security Features */}
          <div className="mt-6 p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center space-x-2 text-gray-700 mb-2">
              <Shield className="w-4 h-4 text-emerald-500" />
              <span className="text-sm font-medium">Vos données sont protégées</span>
            </div>
            <ul className="text-xs text-gray-600 space-y-1">
              <li>• Cryptage AES-256 de niveau bancaire</li>
              <li>• Conformité RGPD et protection des données</li>
              <li>• Serveurs sécurisés en Europe</li>
            </ul>
          </div>

          {/* Login Link */}
          <div className="text-center mt-6 pt-6 border-t border-gray-200">
            <p className="text-gray-600">
              Déjà un compte ?{' '}
              <button
                onClick={onLoginRedirect}
                className="text-emerald-600 hover:text-emerald-700 font-medium underline"
              >
                Connectez-vous
              </button>
            </p>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>500+ utilisateurs</span>
            </div>
            <div className="flex items-center space-x-1">
              <Shield className="w-4 h-4 text-blue-500" />
              <span>100% sécurisé</span>
            </div>
            <div className="flex items-center space-x-1">
              <Gift className="w-4 h-4 text-emerald-500" />
              <span>5 Go gratuits</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
