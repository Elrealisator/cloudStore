import React, { useState } from 'react';
import { 
  ArrowLeft, 
  CreditCard, 
  Smartphone, 
  Building2, 
  Shield, 
  CheckCircle, 
  Clock,
  User,
  Calendar,
  Lock
} from 'lucide-react';

interface PaymentPageProps {
  plan: {
    name: string;
    storage: string;
    price: number;
    features: string[];
  };
  onBack: () => void;
  onSuccess: () => void;
}

const PaymentPage: React.FC<PaymentPageProps> = ({ plan, onBack, onSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState<'orange_money' | 'bank_transfer' | ''>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [bankInfo, setBankInfo] = useState({
    accountName: '',
    accountNumber: '',
    bankName: '',
    swiftCode: ''
  });
  const [orangeMoneyPhone, setOrangeMoneyPhone] = useState('');

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulation du processus de paiement
    setTimeout(() => {
      setIsProcessing(false);
      if (paymentMethod === 'orange_money') {
        alert('Paiement Orange Money initié ! Composez #150*50# pour confirmer.');
      } else {
        alert('Instructions de virement bancaire envoyées par email !');
      }
      onSuccess();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button 
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Retour aux plans</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Plan Summary */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Récapitulatif de votre commande</h2>
            
            <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Plan {plan.name}</h3>
              <p className="text-3xl font-bold text-emerald-600 mb-4">{plan.storage}</p>
              <p className="text-2xl font-bold text-gray-900 mb-4">{plan.price.toLocaleString()} XAF/mois</p>
              
              <div className="space-y-2">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t pt-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Sous-total</span>
                <span className="font-semibold">{plan.price.toLocaleString()} XAF</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">TVA (19.25%)</span>
                <span className="font-semibold">{Math.round(plan.price * 0.1925).toLocaleString()} XAF</span>
              </div>
              <div className="flex justify-between items-center text-lg font-bold border-t pt-2">
                <span>Total</span>
                <span className="text-emerald-600">{Math.round(plan.price * 1.1925).toLocaleString()} XAF</span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Choisissez votre mode de paiement</h2>

            <div className="space-y-4 mb-8">
              {/* Orange Money */}
              <div 
                className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                  paymentMethod === 'orange_money' 
                    ? 'border-orange-500 bg-orange-50' 
                    : 'border-gray-200 hover:border-orange-300'
                }`}
                onClick={() => setPaymentMethod('orange_money')}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">Orange Money</h3>
                    <p className="text-sm text-gray-600">Paiement mobile instantané et sécurisé</p>
                  </div>
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    paymentMethod === 'orange_money' 
                      ? 'bg-orange-500 border-orange-500' 
                      : 'border-gray-300'
                  }`}>
                    {paymentMethod === 'orange_money' && (
                      <CheckCircle className="w-4 h-4 text-white" />
                    )}
                  </div>
                </div>

                {paymentMethod === 'orange_money' && (
                  <div className="mt-4 pt-4 border-t border-orange-200">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Numéro Orange Money
                    </label>
                    <input
                      type="tel"
                      value={orangeMoneyPhone}
                      onChange={(e) => setOrangeMoneyPhone(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="6XX XXX XXX"
                    />
                  </div>
                )}
              </div>

              {/* Virement Bancaire */}
              <div 
                className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                  paymentMethod === 'bank_transfer' 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-blue-300'
                }`}
                onClick={() => setPaymentMethod('bank_transfer')}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">Virement Bancaire</h3>
                    <p className="text-sm text-gray-600">Paiement sécurisé par virement bancaire</p>
                  </div>
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    paymentMethod === 'bank_transfer' 
                      ? 'bg-blue-500 border-blue-500' 
                      : 'border-gray-300'
                  }`}>
                    {paymentMethod === 'bank_transfer' && (
                      <CheckCircle className="w-4 h-4 text-white" />
                    )}
                  </div>
                </div>

                {paymentMethod === 'bank_transfer' && (
                  <div className="mt-4 pt-4 border-t border-blue-200 space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">Coordonnées bancaires CloudStore</h4>
                      <div className="text-sm text-blue-800 space-y-1">
                        <p><strong>Banque :</strong> Afriland First Bank</p>
                        <p><strong>Titulaire :</strong> CloudStore Cameroun SARL</p>
                        <p><strong>N° Compte :</strong> 10033 00001 12345678901 23</p>
                        <p><strong>Code SWIFT :</strong> CCBCCMCX</p>
                        <p><strong>Référence :</strong> Plan {plan.name} - {new Date().getTime()}</p>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nom du titulaire du compte émetteur
                      </label>
                      <input
                        type="text"
                        value={bankInfo.accountName}
                        onChange={(e) => setBankInfo({...bankInfo, accountName: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Nom complet du titulaire"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Numéro de compte émetteur
                      </label>
                      <input
                        type="text"
                        value={bankInfo.accountNumber}
                        onChange={(e) => setBankInfo({...bankInfo, accountNumber: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Votre numéro de compte"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Banque émettrice
                        </label>
                        <input
                          type="text"
                          value={bankInfo.bankName}
                          onChange={(e) => setBankInfo({...bankInfo, bankName: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Nom de votre banque"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Code SWIFT (optionnel)
                        </label>
                        <input
                          type="text"
                          value={bankInfo.swiftCode}
                          onChange={(e) => setBankInfo({...bankInfo, swiftCode: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Code SWIFT"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Security Info */}
            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <div className="flex items-center space-x-2 text-gray-700 mb-2">
                <Shield className="w-4 h-4 text-emerald-500" />
                <span className="text-sm font-medium">Paiement 100% sécurisé</span>
              </div>
              <p className="text-xs text-gray-600">
                Vos informations de paiement sont cryptées et protégées selon les standards bancaires.
              </p>
            </div>

            {/* Payment Button */}
            <button
              onClick={handlePayment}
              disabled={!paymentMethod || isProcessing}
              className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-[1.02] disabled:scale-100 shadow-lg hover:shadow-xl disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Traitement en cours...</span>
                </>
              ) : (
                <>
                  <CreditCard className="w-5 h-5" />
                  <span>
                    {paymentMethod === 'orange_money' ? 'Payer avec Orange Money' : 
                     paymentMethod === 'bank_transfer' ? 'Confirmer le virement' : 
                     'Sélectionnez un mode de paiement'}
                  </span>
                </>
              )}
            </button>

            {paymentMethod === 'bank_transfer' && (
              <div className="mt-4 p-4 bg-blue-50 rounded-xl">
                <div className="flex items-center space-x-2 text-blue-700 mb-2">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-medium">Délai de traitement</span>
                </div>
                <p className="text-xs text-blue-600">
                  Votre compte sera activé sous 24-48h après réception du virement. 
                  Vous recevrez un email de confirmation.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;