"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Send, User, Bot, Loader2, History, BrainCircuit } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

type Message = {
  role: 'user' | 'model' | 'assistant';
  content: string;
};

export default function TutorPage() {
  const { stream, isGenerating, isGroqActive } = useAI();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [currentResponse, setCurrentResponse] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('tutor-chat');
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      setMessages([
        { role: 'model', content: 'Ciao! 👋 Sono il tuo tutor AI. Posso aiutarti a studiare in modo interattivo e privato. Di cosa vogliamo parlare oggi?' }
      ]);
    }
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('tutor-chat', JSON.stringify(messages));
    }
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, currentResponse]);

  const handleSend = async () => {
    if (!input.trim() || isGenerating) return;

    const userMsg = input;
    setInput('');
    const newMessages: Message[] = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setCurrentResponse('');

    try {
      let fullText = '';
      await stream(
        newMessages.map(m => ({ role: m.role === 'model' ? 'assistant' : m.role, content: m.content })),
        undefined,
        (chunk) => {
          fullText += chunk;
          setCurrentResponse(prev => prev + chunk);
        },
        () => {
          setMessages(prev => [...prev, { role: 'model', content: fullText }]);
          setCurrentResponse('');
        }
      );
    } catch (err: any) {
      toast({
        variant: 'destructive',
        title: 'Motore AI non pronto',
        description: 'Attiva l\'AI locale o inserisci una chiave Groq nelle Impostazioni.',
      });
    }
  };

  const clearChat = () => {
    if (confirm('Vuoi davvero cancellare tutta la cronologia?')) {
      setMessages([{ role: 'model', content: 'Cronologia resettata. Da cosa iniziamo adesso?' }]);
      localStorage.removeItem('tutor-chat');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Sidebar />
      <Navbar />
      
      <main className="lg:pl-64 pt-16 h-screen flex flex-col">
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header Chat */}
          <div className="px-4 lg:px-10 py-5 border-b border-white/5 flex items-center justify-between bg-black/20 backdrop-blur-md">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-2xl bg-primary/20 flex items-center justify-center text-primary neon-glow">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-black text-sm uppercase tracking-tight">AI Tutor</h3>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <p className="text-[9px] text-white/40 uppercase tracking-[0.2em] font-bold">
                    {isGroqActive ? 'Groq Turbo Engine' : 'GPU Local Engine'}
                  </p>
                </div>
              </div>
            </div>
            <button 
              onClick={clearChat}
              className="p-3 hover:bg-white/5 rounded-2xl transition-all text-white/30 hover:text-white"
            >
              <History className="w-5 h-5" />
            </button>
          </div>

          {/* Messaggi */}
          <div className="flex-1 overflow-y-auto p-4 lg:p-10 space-y-10 scrollbar-custom" ref={scrollRef}>
            <div className="max-w-3xl mx-auto space-y-12">
              {messages.map((msg, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "flex gap-4 lg:gap-6 animate-slide-up",
                    msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 lg:w-12 lg:h-12 rounded-2xl flex items-center justify-center shrink-0 border-2 transition-all",
                    msg.role === 'user' 
                      ? "bg-white/5 border-white/10 text-white/60" 
                      : "bg-primary border-primary/20 neon-glow text-white"
                  )}>
                    {msg.role === 'user' ? <User className="w-5 h-5 lg:w-6 lg:h-6" /> : <Bot className="w-5 h-5 lg:w-6 lg:h-6" />}
                  </div>
                  <div className={cn(
                    "p-5 lg:p-8 rounded-2xl lg:rounded-[2rem] max-w-[85%] border shadow-xl leading-relaxed text-sm lg:text-[15px] font-medium",
                    msg.role === 'user' 
                      ? "bg-white/[0.03] border-white/10 rounded-tr-none text-white/80" 
                      : "bg-primary/[0.04] border-primary/20 rounded-tl-none text-white/95"
                  )}>
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))}
              
              {currentResponse && (
                <div className="flex gap-4 lg:gap-6 animate-slide-up">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-2xl bg-primary border-primary/20 neon-glow text-white flex items-center justify-center shrink-0">
                    <Bot className="w-5 h-5 lg:w-6 lg:h-6" />
                  </div>
                  <div className="p-5 lg:p-8 rounded-2xl lg:rounded-[2rem] max-w-[85%] border shadow-xl bg-primary/[0.04] border-primary/20 rounded-tl-none text-white">
                    <p className="whitespace-pre-wrap">
                      {currentResponse}
                      <span className="inline-block w-1.5 h-4 bg-primary ml-2 animate-pulse" />
                    </p>
                  </div>
                </div>
              )}

              {isGenerating && !currentResponse && (
                <div className="flex gap-4 lg:gap-6 animate-pulse">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-2xl bg-primary/20 flex items-center justify-center border-2 border-primary/10">
                    <Loader2 className="w-5 h-5 lg:w-6 lg:h-6 text-primary animate-spin" />
                  </div>
                  <div className="p-5 lg:p-8 rounded-2xl lg:rounded-[2rem] bg-white/[0.03] border border-white/10 w-48 h-20 rounded-tl-none" />
                </div>
              )}
            </div>
          </div>

          {/* Input Bar */}
          <div className="p-4 lg:p-10 bg-black/30 backdrop-blur-3xl border-t border-white/5">
            <div className="max-w-3xl mx-auto relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-accent/30 rounded-[2rem] blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Chiedi pure al tuo tutor..."
                  className="w-full bg-[#08080c] border border-white/10 focus:border-primary/50 focus:ring-0 rounded-[1.8rem] py-4 lg:py-6 pl-6 lg:pl-10 pr-16 lg:pr-20 text-white outline-none transition-all placeholder:text-white/10 text-xs lg:text-sm shadow-2xl"
                />
                <button 
                  onClick={handleSend}
                  disabled={isGenerating || !input.trim()}
                  className="absolute right-2 lg:right-3 top-1/2 -translate-y-1/2 p-3 lg:p-4 rounded-2xl bg-primary text-white neon-glow hover:scale-[1.05] active:scale-[0.95] transition-all disabled:opacity-50 disabled:scale-100"
                >
                  {isGenerating ? <Loader2 className="w-5 h-5 lg:w-6 lg:h-6 animate-spin" /> : <Send className="w-5 h-5 lg:w-6 lg:h-6" />}
                </button>
              </div>
            </div>
            <p className="text-center text-[8px] lg:text-[9px] text-white/10 font-bold uppercase tracking-[0.4em] mt-4 lg:mt-6">
              {isGroqActive ? 'Potenziato dal Cloud' : 'Inferenza locale via WebGPU'}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}