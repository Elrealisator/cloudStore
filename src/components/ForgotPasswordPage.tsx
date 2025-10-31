import React, { useState } from 'react';
import { Mail, ArrowLeft, Send, AlertCircle, CheckCircle, RotateCcw } from 'lucide-react';
import axios from 'axios';

interface ForgotPasswordPageProps {
  onBack: () => void; // Retour à la page d'accueil
  onLoginRedirect: () => void; // Redirection vers la page de connexion
}

const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ onBack, onLoginRedirect }) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // URL de base de votre API Strapi.
  // Correction: Utilisation de l'URL par défaut car import.meta.env peut ne pas être supporté.
  const STRAPI_API_URL = 'http://localhost:1337'; 
  const API_ENDPOINT = `${STRAPI_API_URL}/api/auth/forgot-password`;

  // Gère les changements dans le champ email
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMessage('Veuillez entrer une adresse email.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const response = await axios.post(API_ENDPOINT, {
        email: email,
      });

      if (response.status === 200) {
        setSuccessMessage('Si cette adresse email est associée à un compte, nous vous avons envoyé un lien de réinitialisation de mot de passe.');
      } else {
        // Logique de sécurité: Strapi renvoie généralement 200 même si l'email n'existe pas pour éviter l'énumération d'utilisateurs.
        setSuccessMessage('Une demande de réinitialisation a été envoyée. Veuillez vérifier votre boîte de réception.');
      }
    } catch (error: any) {
      console.error('Erreur lors de la demande de mot de passe oublié:', error.response || error);
      
      // Nouvelle gestion d'erreur spécifique au Network Error
      if (axios.isAxiosError(error) && !error.response) {
         setErrorMessage("Erreur de connexion au serveur Strapi. Veuillez vous assurer que l'API est démarrée sur " + STRAPI_API_URL + " et que les règles CORS sont configurées correctement.");
      } else if (error.response && error.response.data && error.response.data.error) {
         // Gestion des erreurs spécifiques de Strapi
         setErrorMessage(error.response.data.error.message || 'Erreur: Impossible d\'envoyer la demande. Veuillez vérifier l\'adresse email ou réessayer plus tard.');
      }
       else {
        setErrorMessage('Erreur: Impossible d\'envoyer la demande. Veuillez vérifier l\'adresse email ou réessayer plus tard.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center p-4">
      <div className="relative w-full max-w-md">
        
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-6 flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Retour à l'accueil</span>
        </button>

        {/* Main Card */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 p-8">
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                <RotateCcw className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Réinitialiser le mot de passe
                </h1>
              </div>
            </div>

            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Nous allons vous aider.
            </h2>
            <p className="text-gray-600 text-sm">
              Entrez l'adresse email associée à votre compte pour recevoir un lien de réinitialisation.
            </p>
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

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Adresse email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={email}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-[1.02] disabled:scale-100 shadow-lg hover:shadow-xl disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Envoi en cours...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Envoyer le lien de réinitialisation</span>
                </>
              )}
            </button>
          </form>

          {/* Back to Login Link */}
          <div className="text-center mt-6 pt-6 border-t border-gray-200">
            <p className="text-gray-600">
              Vous avez retrouvé votre mot de passe ?{' '}
              <button
                onClick={onLoginRedirect}
                className="text-purple-600 hover:text-purple-700 font-medium underline"
              >
                Retour à la connexion
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
