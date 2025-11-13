import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaTimes, FaPaperPlane } from 'react-icons/fa';
import { knowledgeBase } from '../data/knowledgeBase'; // <-- ensure you imported the intelligent version

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { 
            text: '👋 Hello! I’m your NeoVaccineMate assistant. You can ask me in English or Hindi — like “mera baby ko bukhar hai” or “what is BCG?”.',
            sender: 'bot'
        }
    ]);
    const [input, setInput] = useState('');
    const chatEndRef = useRef(null);

    // Scroll to latest message
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Intelligent bot response using knowledgeBase
    const getBotResponse = (userInput) => {
        const intent = knowledgeBase.intelligence.detectIntent(userInput);
        const response = knowledgeBase.intelligence.getResponse(intent, userInput);
        return response;
    };

    const handleSend = () => {
        if (input.trim() === '') return;

        const userMessage = { text: input, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInput('');

        setTimeout(() => {
            const botResponseText = getBotResponse(input);
            const botMessage = { text: botResponseText, sender: 'bot' };
            setMessages(prev => [...prev, botMessage]);
        }, 700);
    };

    return (
        <>
            {/* Floating Chat Toggle Button */}
            <div className="fixed bottom-6 right-6 z-50">
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(!isOpen)}
                    className="bg-indigo-600 text-white rounded-full p-4 shadow-2xl"
                >
                    {isOpen ? <FaTimes size={24} /> : <FaRobot size={24} />}
                </motion.button>
            </div>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="fixed bottom-24 right-6 w-80 sm:w-96 h-[500px] bg-white rounded-2xl shadow-xl flex flex-col z-50 overflow-hidden"
                    >
                        <header className="bg-indigo-600 text-white p-4 text-center font-bold text-lg">
                            NeoVaccineMate Assistant 🤖
                        </header>

                        <main className="flex-1 p-4 overflow-y-auto bg-gray-50">
                            {messages.map((msg, index) => (
                                <div key={index} className={`my-3 flex ${msg.sender === 'bot' ? 'justify-start' : 'justify-end'}`}>
                                    <div
                                        className={`py-2 px-4 rounded-2xl max-w-[85%] shadow-sm ${
                                            msg.sender === 'bot'
                                                ? 'bg-white text-gray-800 rounded-bl-none'
                                                : 'bg-indigo-500 text-white rounded-br-none'
                                        }`}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            <div ref={chatEndRef} />
                        </main>

                        <footer className="p-3 border-t bg-white">
                            <div className="flex">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Ask me anything..."
                                    className="flex-1 px-4 py-2 border rounded-l-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!input.trim()}
                                    className="bg-indigo-600 text-white px-5 py-2 rounded-r-full hover:bg-indigo-700 disabled:opacity-50"
                                >
                                    <FaPaperPlane />
                                </button>
                            </div>
                        </footer>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Chatbot;
