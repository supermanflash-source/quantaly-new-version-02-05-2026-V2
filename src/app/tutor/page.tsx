
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Sidebar, Navbar } from '@/components/Navigation';
import { Send, User, Bot, Loader2, Sparkles, History } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { AIModelSetup } from '@/components/AIModelSetup';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

type Message = {
  role: 'user' | 'model' | 'assistant';
  content: string;
};

export default function TutorPage() {
  const { stream, isGenerating, localModelStatus } = useAI();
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
        { role: 'model', content: 'Ciao! 👋 Sono il tuo tutor AI locale. Grazie alla tecnologia WebGPU, posso aiutarti a studiare direttamente dal tuo browser senza inviare i tuoi dati su server esterni. Di cosa vogliamo parlare oggi?' }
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
      
      <main className="pl-64 pt-16 h-screen flex flex-col">
        {localModelStatus === 'idle' && (
          <div className="flex-1 flex items-center justify-center p-8">
            <AIModelSetup />
          </div>
        )}

        {localModelStatus !== 'idle' && (
          <>
            <div className="px-8 py-4 border-b border-white/5 flex items-center justify-between bg-black/20 backdrop-blur-md">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-tight">Sessione Tutor Locale</h3>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Privacy-First Apprendimento</p>
                </div>
              </div>
              <button 
                onClick={clearChat}
                className="p-2 hover:bg-white/5 rounded-xl transition-colors text-white/40 hover:text-white"
                title="Svuota Cronologia"
              >
                <History className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-custom" ref={scrollRef}>
              <div className="max-w-3xl mx-auto space-y-8">
                {messages.map((msg, i) => (
                  <div 
                    key={i} 
                    className={cn(
                      "flex gap-5 animate-slide-up",
                      msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                    )}
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border-2",
                      msg.role === 'user' 
                        ? "bg-white/5 border-white/10 text-white" 
                        : "bg-primary border-primary/20 neon-glow text-white"
                    )}>
                      {msg.role === 'user' ? <User className="w-6 h-6" /> : <Bot className="w-6 h-6" />}
                    </div>
                    <div className={cn(
                      "p-6 rounded-3xl max-w-[85%] border shadow-2xl leading-relaxed text-base",
                      msg.role === 'user' 
                        ? "bg-white/[0.03] border-white/10 rounded-tr-none text-white/80" 
                        : "bg-primary/5 border-primary/20 rounded-tl-none text-white"
                    )}>
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
                
                {currentResponse && (
                  <div className="flex gap-5 animate-slide-up">
                    <div className="w-12 h-12 rounded-2xl bg-primary border-primary/20 neon-glow text-white flex items-center justify-center shrink-0">
                      <Bot className="w-6 h-6" />
                    </div>
                    <div className="p-6 rounded-3xl max-w-[85%] border shadow-2xl bg-primary/5 border-primary/20 rounded-tl-none text-white">
                      <p className="whitespace-pre-wrap">{currentResponse}<span className="inline-block w-2 h-5 bg-primary ml-1 animate-pulse" /></p>
                    </div>
                  </div>
                )}

                {isGenerating && !currentResponse && (
                  <div className="flex gap-5 animate-pulse">
                    <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center border-2 border-primary/10">
                      <Loader2 className="w-6 h-6 text-primary animate-spin" />
                    </div>
                    <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 w-32 h-16 rounded-tl-none" />
                  </div>
                )}
              </div>
            </div>

            <div className="p-8 bg-black/40 backdrop-blur-3xl border-t border-white/5">
              <div className="max-w-3xl mx-auto relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-3xl blur opacity-20 group-focus-within:opacity-40 transition-opacity" />
                <div className="relative">
                  <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Chiedi pure, l'AI gira sulla tua GPU..."
                    className="w-full bg-[#05040a] border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary rounded-2xl py-5 pl-8 pr-16 text-white outline-none transition-all placeholder:text-white/20 shadow-2xl"
                  />
                  <button 
                    onClick={handleSend}
                    disabled={isGenerating || !input.trim()}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-xl bg-primary text-white neon-glow hover:scale-[1.05] active:scale-[0.95] transition-all disabled:opacity-50"
                  >
                    {isGenerating ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
