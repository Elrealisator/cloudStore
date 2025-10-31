import { CheckCircle } from 'lucide-react';

export default function EmailConfirmed() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white">
      <div className="bg-white rounded-xl shadow-lg p-10 max-w-md text-center">
        <CheckCircle className="mx-auto text-green-500 w-16 h-16 mb-4" />
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Email confirmé 🎉</h1>
        <p className="text-gray-600 mb-6">
          Votre adresse e-mail a été vérifiée avec succès. Vous pouvez maintenant accéder à votre espace CloudStore.
        </p>
        <a
          href="/login"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
        >
          Se connecter
        </a>
      </div>
    </div>
  );
}