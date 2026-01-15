
import React, { useState, useRef, useEffect } from 'react';
import { chatWithIA } from '../services/gemini';
import { Message } from '../types';

const ChatbotIA: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Bon dia! Soc l’assistent de Miguel Carpintero. En què et puc ajudar avui? Estàs pensant en una reforma o una obra nova?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMsg: Message = { role: 'user', content: inputValue };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputValue('');
    setIsTyping(true);

    const response = await chatWithIA(newMessages);
    
    setMessages([...newMessages, { role: 'assistant', content: response }]);
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] font-sans">
      {/* Chat Button amb blau corporatiu */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-[#003B5C] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-[#C5A059] transition-all duration-300"
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[550px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-neutral-100 animate-fade-in-up">
          {/* Header amb blau corporatiu */}
          <div className="bg-[#003B5C] p-6 text-white">
            <h4 className="font-serif text-lg leading-tight">Assistent Miguel Carpintero</h4>
            <p className="text-[10px] uppercase tracking-widest text-neutral-200 mt-1">Sempre al teu servei</p>
          </div>

          {/* Messages Area */}
          <div ref={scrollRef} className="flex-grow p-6 overflow-y-auto space-y-4 bg-neutral-50/50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-[#003B5C] text-white rounded-tr-none shadow-md' 
                    : 'bg-white border border-neutral-100 text-neutral-700 shadow-sm rounded-tl-none'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-neutral-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                  <div className="w-1.5 h-1.5 bg-[#003B5C]/30 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-[#003B5C]/30 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-[#003B5C]/30 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          {/* Privacy Note */}
          <div className="px-6 py-2 bg-white text-[9px] text-neutral-400 text-center border-t border-neutral-100">
            L'IA pot cometre errors. En continuar acceptes la nostra política de privacitat.
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-neutral-100 flex gap-2">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Escriu el teu missatge..."
              className="flex-grow bg-neutral-100 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#003B5C] transition-all"
            />
            <button 
              onClick={handleSend}
              className="w-11 h-11 bg-[#003B5C] text-white rounded-full flex items-center justify-center hover:bg-[#C5A059] transition-all disabled:opacity-50 shadow-md"
              disabled={!inputValue.trim() || isTyping}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatbotIA;
