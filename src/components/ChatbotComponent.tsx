import React, { useState, useEffect, useRef } from 'react';
import { Send, X, Bot, User } from 'lucide-react';

const ChatbotComponent = ({ onClose }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Salut ! Je suis ton assistant CloudStore Cameroun. Comment puis-je t'aider aujourd'hui ? 😊", sender: 'bot', timestamp: new Date() },
    { id: 2, text: "Tu peux me poser des questions sur nos forfaits, la sécurité, les produits (caméras, switchs, etc.), ou les modes de paiement (Orange Money, livraison).", sender: 'bot', timestamp: new Date() },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputMessage.trim() === '') return;

    const newMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prevMessages) => [...prevMessages, newMessage]);
    processBotResponse(inputMessage);
    setInputMessage('');
  };

  const processBotResponse = (userMessage) => {
    const lowerCaseMessage = userMessage.toLowerCase();
    let botResponse = {
      id: messages.length + 2,
      text: "Désolé, je n'ai pas bien compris. Peux-tu reformuler ? Je suis là pour t'aider avec nos services CloudStore.",
      sender: 'bot',
      timestamp: new Date(),
    };

    // Réponses spécifiques basées sur tes produits et paiements
    if (lowerCaseMessage.includes("forfait") || lowerCaseMessage.includes("prix") || lowerCaseMessage.includes("tarif")) {
      botResponse.text = "Nous avons plusieurs forfaits adaptés à vos besoins : Essentiel (gratuit), Standard, Premium, Professionnel et Entreprise. Vous pouvez consulter la section 'Tarifs' pour plus de détails. 😉";
    } else if (lowerCaseMessage.includes("sécurité") || lowerCaseMessage.includes("protéger")) {
      botResponse.text = "Vos données sont très importantes pour nous ! Elles sont protégées par un cryptage de pointe et stockées sur des serveurs sécurisés au Cameroun. 🔒";
    } else if (lowerCaseMessage.includes("orange money") || lowerCaseMessage.includes("paiement") || lowerCaseMessage.includes("payer")) {
      botResponse.text = "Oui, vous pouvez régler vos abonnements facilement avec Orange Money ! Nous acceptons aussi le paiement à la livraison pour certains services ou produits spécifiques. 💰";
    } else if (lowerCaseMessage.includes("livraison")) {
      botResponse.text = "Le paiement à la livraison est disponible pour l'achat de nos produits physiques comme les **caméras**, **switchs**, **routeurs**, **claviers**, **imprimantes** et **câbles** que nous proposons en complément de nos services cloud. 🚚";
    } else if (lowerCaseMessage.includes("caméra") || lowerCaseMessage.includes("caméras")) {
        botResponse.text = "Nous proposons une sélection de caméras de sécurité de haute qualité, souvent intégrées à nos solutions de surveillance cloud. Elles sont disponibles à l'achat et la livraison est possible. 📸";
    } else if (lowerCaseMessage.includes("switch") || lowerCaseMessage.includes("switchs")) {
        botResponse.text = "Nos switchs réseau sont conçus pour optimiser votre connectivité et sont compatibles avec nos services. N'hésitez pas à demander un devis ! 🔌";
    } else if (lowerCaseMessage.includes("routeur") || lowerCaseMessage.includes("routeurs")) {
        botResponse.text = "Nous avons des routeurs performants pour assurer une connexion internet stable et sécurisée, parfaite pour accéder à votre cloud. 📡";
    } else if (lowerCaseMessage.includes("clavier") || lowerCaseMessage.includes("claviers")) {
        botResponse.text = "Nous proposons aussi des claviers et autres périphériques pour compléter votre équipement informatique. ⌨️";
    } else if (lowerCaseMessage.includes("imprimante") || lowerCaseMessage.includes("imprimantes")) {
        botResponse.text = "Besoin d'une imprimante ? Nous avons des modèles variés pour vos besoins professionnels ou personnels. 🖨️";
    } else if (lowerCaseMessage.includes("câble") || lowerCaseMessage.includes("câbles")) {
        botResponse.text = "Nous fournissons une gamme de câbles de qualité (Ethernet, HDMI, USB, etc.) essentiels pour vos installations. 🔗";
    } else if (lowerCaseMessage.includes("aide") || lowerCaseMessage.includes("question") || lowerCaseMessage.includes("support")) {
      botResponse.text = "Bien sûr ! Je suis là pour ça. N'hésitez pas à me poser d'autres questions. Si besoin, vous pouvez aussi nous contacter via la section 'Contact'. 🤝";
    } else if (lowerCaseMessage.includes("bonjour") || lowerCaseMessage.includes("salut")) {
      botResponse.text = "Bonjour ! Comment puis-je vous assister avec CloudStore aujourd'hui ?";
    } else if (lowerCaseMessage.includes("merci") || lowerCaseMessage.includes("cool")) {
      botResponse.text = "De rien ! Je suis là pour vous. 😊";
    } else if (lowerCaseMessage.includes("compte") || lowerCaseMessage.includes("connexion") || lowerCaseMessage.includes("tableau de bord")) {
      botResponse.text = "Pour toute question liée à votre compte ou pour accéder à votre tableau de bord, je vous invite à vous connecter. Si vous n'avez pas de compte, vous pouvez vous inscrire gratuitement !";
    } else if (lowerCaseMessage.includes("contact")) {
      botResponse.text = "Vous pouvez nous contacter directement via le formulaire de contact sur notre site, ou en utilisant les informations de contact dans le pied de page (téléphone, email, localisation).";
    }

    setTimeout(() => {
      setMessages((prevMessages) => [...prevMessages, botResponse]);
    }, 500); // Délai pour simuler une "réflexion" du bot
  };

  return (
    <div className="fixed bottom-24 right-6 w-80 h-[500px] bg-white rounded-lg shadow-xl flex flex-col z-[99] overflow-hidden border border-gray-200">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-blue-600 p-4 flex items-center justify-between shadow-md">
        <div className="flex items-center space-x-3">
          <Bot className="w-8 h-8 text-white" />
          <div>
            <h3 className="text-lg font-bold text-white">CloudBot</h3>
            <p className="text-xs text-emerald-100">En ligne</p>
          </div>
        </div>
        <button onClick={onClose} className="text-white hover:text-gray-200 p-1 rounded-full hover:bg-white/20 transition-colors">
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Messages Area - WhatsApp style */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-100" style={{ backgroundImage: `url('https://i.pinimg.com/736x/8c/98/28/8c9828469d45e43a91e0a294747b0a79.jpg')`, backgroundSize: 'cover' }}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[75%] p-3 rounded-lg shadow-sm relative ${
                msg.sender === 'user'
                  ? 'bg-blue-500 text-white rounded-br-none' // User bubble
                  : 'bg-white text-gray-800 rounded-bl-none' // Bot bubble
              }`}
            >
              {msg.text}
              <div className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-blue-200' : 'text-gray-500'} text-right`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} /> {/* For auto-scrolling */}
      </div>

      {/* Message Input */}
      <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 bg-white flex items-center space-x-3">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Écrivez un message..."
          className="flex-1 p-3 rounded-full bg-gray-100 border border-gray-300 focus:outline-none focus:border-emerald-500 text-gray-800"
        />
        <button
          type="submit"
          className="bg-emerald-600 text-white p-3 rounded-full hover:bg-emerald-700 transition-colors"
          aria-label="Envoyer le message"
        >
          <Send className="w-6 h-6" />
        </button>
      </form>
    </div>
  );
};

export default ChatbotComponent;