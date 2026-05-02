"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Send, User, Bot, Loader2 } from 'lucide-react';
import { aiTutorConversation, AITutorConversationInput } from '@/ai/flows/ai-tutor-conversation-flow';
import { cn } from '@/lib/utils';

type Message = {
  role: 'user' | 'model';
  content: string;
};

export default function TutorPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: 'Ciao! Sono il tuo tutor AI. Su cosa vorresti lavorare oggi? Se sei bloccato con un argomento, dimmelo e cercheremo di capire insieme come risolverlo.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    const newMessages: Message[] = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const chatHistory = newMessages.slice(-20).map(m => ({
        role: m.role,
        content: m.content
      }));

      const response = await aiTutorConversation({
        chatHistory,
        currentMessage: userMsg,
        subject: 'Generale'
      });

      setMessages([...newMessages, { role: 'model', content: response.responseMessage }]);
    } catch (error) {
      console.error(error);
      setMessages([...newMessages, { role: 'model', content: "Scusa, ho avuto un problema tecnico. Possiamo riprovare?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Sidebar />
      <Navbar />
      
      <main className="pl-64 pt-16 h-screen flex flex-col">
        <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-custom" ref={scrollRef}>
          <div className="max-w-3xl mx-auto space-y-6">
            {messages.map((msg, i) => (
              <div 
                key={i} 
                className={cn(
                  "flex gap-4 animate-slide-up",
                  msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                  msg.role === 'user' ? "bg-white/10 text-white" : "bg-primary neon-glow text-white"
                )}>
                  {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </div>
                <div className={cn(
                  "p-4 rounded-2xl max-w-[80%] border",
                  msg.role === 'user' 
                    ? "bg-white/5 border-white/10 rounded-tr-none text-white/90" 
                    : "bg-primary/10 border-primary/20 rounded-tl-none text-white"
                )}>
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-4 animate-pulse">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Loader2 className="w-5 h-5 text-primary animate-spin" />
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 w-24 h-12" />
              </div>
            )}
          </div>
        </div>

        <div className="p-8 border-t border-white/10 bg-[#0A0A0A]">
          <div className="max-w-3xl mx-auto relative">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Fai una domanda o spiega dove sei bloccato..."
              className="w-full bg-white/5 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary rounded-2xl py-4 pl-6 pr-14 text-white outline-none transition-all placeholder:text-white/30"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-primary text-white neon-glow hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:pointer-events-none"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}