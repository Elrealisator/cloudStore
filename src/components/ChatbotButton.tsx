import React from 'react';
import { MessageCircle } from 'lucide-react';

const ChatbotButton = ({ onClick, isOpen }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 bg-emerald-600 text-white p-4 rounded-full shadow-lg hover:bg-emerald-700 transition-transform duration-200 transform hover:scale-110 z-[100]"
      aria-label={isOpen ? "Fermer le chatbot" : "Ouvrir le chatbot"}
    >
      <MessageCircle className="w-8 h-8" />
    </button>
  );
};

export default ChatbotButton;