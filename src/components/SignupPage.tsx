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
  // Modifier onSuccess pour potentiellement passer des données si nécessaire,
  // bien que pour l'inscription avec email de confirmation,
  // on affiche juste un message à l'utilisateur.
  onSuccess: () => void;
  // Ajouter une prop pour rediriger vers la page de connexion
  onLoginRedirect: () => void;
}

const SignupPage: React.FC<SignupPageProps> = ({ onBack, onSuccess, onLoginRedirect }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    // Le champ 'phone' est ici pour la 2FA future. Strapi peut le stocker dans le modèle User.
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
  // Assurez-vous que cette URL est correcte pour votre environnement (local ou déployé).
 const STRAPI_API_URL = import.meta.env.VITE_STRAPI_API_URL || 'http://localhost:1337';

  // Gère les changements dans les champs du formulaire
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Effacer le message d'erreur dès que l'utilisateur commence à taper à nouveau
    setErrorMessage('');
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
      setErrorMessage('Vous devez accepter les conditions d\'utilisation.');
      return;
    }
    // Ajoutez d'autres validations si nécessaire (ex: complexité du mot de passe, format du numéro de téléphone)

    setIsSubmitting(true);

    try {
      // Préparer les données pour Strapi.
      // Strapi s'attend à 'username', 'email', 'password'.
      // Pour le moment, nous utilisons l'email comme 'username' pour simplifier.
      // Le 'phone' peut être ajouté comme un champ personnalisé dans le modèle User de Strapi
      // ou géré dans un champ additionnel si vous avez étendu le plugin users-permissions.
      const payload = {
        username: formData.email, // Souvent l'email est utilisé comme nom d'utilisateur par défaut
        email: formData.email,
        password: formData.password,
        // Si vous avez ajouté un champ 'phone' à votre modèle utilisateur Strapi (extension du plugin users-permissions)
        // vous pouvez l'envoyer ici. Sinon, Strapi l'ignorera par défaut.
        phone: formData.phone // S'assurer que Strapi est configuré pour accepter ce champ
      };

      const response = await axios.post(`${STRAPI_API_URL}/api/auth/local/register`, payload);

      if (response.status === 200) {
        // Inscription réussie. Strapi envoie un e-mail de confirmation.
        setSuccessMessage('Compte créé avec succès ! Vérifiez votre email pour activer votre compte. Vous serez redirigé dans quelques secondes.');
        // Appelez onSuccess pour notifier le composant parent ou pour gérer la redirection.
        // Ici, on redirige vers la page de connexion après un court délai.
        setTimeout(() => {
          onLoginRedirect(); // Redirige l'utilisateur vers la page de connexion
          onSuccess(); // Signale que l'opération est un succès
        }, 3000); // Redirection après 3 secondes
      } else {
        // Gérer les cas où le statut n'est pas 200 mais l'API a quand même retourné une erreur
        // Cela est moins courant avec axios si le statut est hors 2xx, car il lèvera une erreur.
        setErrorMessage('Une erreur inattendue est survenue lors de l\'inscription.');
      }

    } catch (error: any) {
      // Gérer les erreurs de l'API Strapi (ex: email déjà pris, validation échouée)
      console.error('Erreur d\'inscription:', error);

      if (error.response) {
        // L'API Strapi a répondu avec un statut d'erreur (ex: 400 Bad Request)
        const strapiError = error.response.data.error;
        if (strapiError && strapiError.message) {
          setErrorMessage(strapiError.message);
        } else {
          setErrorMessage('Erreur du serveur : ' + error.response.statusText);
        }
      } else if (error.request) {
        // La requête a été faite mais aucune réponse n'a été reçue (ex: serveur Strapi non démarré)
        setErrorMessage('Impossible de se connecter au serveur. Veuillez réessayer plus tard.');
      } else {
        // Autre chose s'est produite lors de la configuration de la requête
        setErrorMessage('Une erreur inattendue est survenue. Veuillez vérifier votre connexion internet.');
      }
    } finally {
      setIsSubmitting(false); // Arrêter l'indicateur de chargement
    }
  };

  const handleSocialSignup = (provider: string) => {
    // Pour l'intégration des réseaux sociaux avec Strapi, vous redirigeriez l'utilisateur
    // vers une route d'authentification Strapi spécifique (ex: /api/connect/google)
    // Strapi gérera ensuite la redirection vers Google/Facebook, la connexion, et la redirection vers votre frontend.
    // Pour l'instant, c'est juste une alerte.
    alert(`Inscription avec ${provider} - Fonctionnalité à venir`);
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
            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                  Prénom *
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName" // Ajout de l'attribut name
                  required
                  value={formData.firstName}
                  onChange={handleChange} // Utilisation de la nouvelle fonction handleChange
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
                  name="lastName" // Ajout de l'attribut name
                  required
                  value={formData.lastName}
                  onChange={handleChange} // Utilisation de la nouvelle fonction handleChange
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
                  name="email" // Ajout de l'attribut name
                  required
                  value={formData.email}
                  onChange={handleChange} // Utilisation de la nouvelle fonction handleChange
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            {/* Phone Field */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                Téléphone (optionnel)
              </label>
              <input
                type="tel"
                id="phone"
                name="phone" // Ajout de l'attribut name
                value={formData.phone}
                onChange={handleChange} // Utilisation de la nouvelle fonction handleChange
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
                  name="password" // Ajout de l'attribut name
                  required
                  value={formData.password}
                  onChange={handleChange} // Utilisation de la nouvelle fonction handleChange
                  className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  placeholder="Minimum 8 caractères"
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
                  name="confirmPassword" // Ajout de l'attribut name
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange} // Utilisation de la nouvelle fonction handleChange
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
                onClick={onLoginRedirect} // Utilisation de la nouvelle prop pour la redirection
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