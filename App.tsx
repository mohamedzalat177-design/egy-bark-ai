
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { AIModel, ChatSession, Message, ComparisonResponse, QueryAnalysis } from './types';
import { AIService } from './services/aiService';
import Sidebar from './components/Sidebar';
import ModelSelector from './components/ModelSelector';
import MessageList from './components/MessageList';

const App: React.FC = () => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [activeModel, setActiveModel] = useState<AIModel>(AIModel.GEMINI);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize first session
  useEffect(() => {
    if (sessions.length === 0) {
      const newSession: ChatSession = {
        id: crypto.randomUUID(),
        title: 'New Conversation',
        messages: [],
        activeModel: AIModel.GEMINI,
        createdAt: Date.now()
      };
      setSessions([newSession]);
      setCurrentSessionId(newSession.id);
    }
  }, [sessions.length]);

  const currentSession = sessions.find(s => s.id === currentSessionId);

  const handleSendMessage = async () => {
    if (!input.trim() || !currentSessionId || isLoading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input,
      model: activeModel,
      timestamp: Date.now()
    };

    // Update UI immediately
    setSessions(prev => prev.map(s => 
      s.id === currentSessionId 
        ? { ...s, messages: [...s.messages, userMessage], title: s.messages.length === 0 ? input.slice(0, 30) : s.title }
        : s
    ));
    setInput('');
    setIsLoading(true);

    try {
      if (activeModel === AIModel.ALL) {
        // Multi-model comparison logic
        const analysis = await AIService.analyzeQuery(input);
        const comparisons = await AIService.compareModels(input);
        
        const assistantMessage: Message = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: 'Aggregated comparison complete.',
          model: activeModel,
          timestamp: Date.now(),
          comparisonResults: comparisons,
          queryAnalysis: analysis
        };

        setSessions(prev => prev.map(s => 
          s.id === currentSessionId ? { ...s, messages: [...s.messages, assistantMessage] } : s
        ));
      } else {
        // Single model logic
        let modelToUse = activeModel;
        let analysis: QueryAnalysis | undefined;

        if (activeModel === AIModel.AUTO) {
          analysis = await AIService.analyzeQuery(input);
          modelToUse = analysis.recommendedModel;
        }

        const responseText = await AIService.generateSingle(input, modelToUse);
        
        const assistantMessage: Message = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: responseText,
          model: modelToUse,
          timestamp: Date.now(),
          queryAnalysis: analysis
        };

        setSessions(prev => prev.map(s => 
          s.id === currentSessionId ? { ...s, messages: [...s.messages, assistantMessage] } : s
        ));
      }
    } catch (error) {
      console.error(error);
      // Simple error handling
      alert("Failed to get response. Please check your API configuration.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSynthesize = async (messageId: string) => {
    if (isLoading) return;
    setIsLoading(true);

    try {
      const msg = currentSession?.messages.find(m => m.id === messageId);
      if (!msg?.comparisonResults) return;

      const synthesized = await AIService.synthesizeBestAnswer(msg.comparisonResults);

      setSessions(prev => prev.map(s => 
        s.id === currentSessionId 
          ? { 
              ...s, 
              messages: s.messages.map(m => 
                m.id === messageId ? { ...m, content: synthesized, isSynthesized: true } : m
              ) 
            }
          : s
      ));
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const createNewSession = () => {
    const newSession: ChatSession = {
      id: crypto.randomUUID(),
      title: 'New Conversation',
      messages: [],
      activeModel: activeModel,
      createdAt: Date.now()
    };
    setSessions([newSession, ...sessions]);
    setCurrentSessionId(newSession.id);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        sessions={sessions}
        currentId={currentSessionId}
        onSelectSession={setCurrentSessionId}
        onNewSession={createNewSession}
      />

      <main className="flex-1 flex flex-col relative bg-[#0a0a0a]">
        <ModelSelector 
          activeModel={activeModel} 
          onSelect={setActiveModel} 
          disabled={isLoading}
        />

        <MessageList 
          messages={currentSession?.messages || []} 
          isLoading={isLoading} 
          onSynthesize={handleSynthesize}
        />

        {/* Input Area */}
        <div className="p-4 border-t border-white/5 bg-black/40">
          <div className="max-w-4xl mx-auto relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder={`Message AI cluster (${activeModel === AIModel.ALL ? 'All Models' : activeModel})...`}
              rows={1}
              className="w-full bg-neutral-900 border border-white/10 rounded-2xl px-4 py-4 pr-12 focus:outline-none focus:ring-1 focus:ring-amber-500/50 resize-none max-h-48 overflow-y-auto custom-scrollbar"
              style={{ height: 'auto', minHeight: '56px' }}
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !input.trim()}
              className={`absolute right-3 bottom-3 p-2 rounded-xl transition-all ${
                input.trim() ? 'bg-amber-500 text-black hover:bg-amber-400' : 'bg-neutral-800 text-neutral-500'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
          <p className="text-[10px] text-center text-neutral-600 mt-2">
            OmniAI utilizes advanced cross-model synthesis. Responses are generated via secure API orchestration.
          </p>
        </div>
      </main>
    </div>
  );
};

export default App;
