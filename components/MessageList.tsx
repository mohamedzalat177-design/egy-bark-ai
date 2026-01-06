
import React from 'react';
import { Message, AIModel, ComparisonResponse } from '../types';
import { MODEL_CONFIGS } from '../constants';
import ReactMarkdown from 'https://esm.sh/react-markdown';

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
  onSynthesize: (messageId: string) => void;
}

const MessageList: React.FC<MessageListProps> = ({ messages, isLoading, onSynthesize }) => {
  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-neutral-500 space-y-4">
        <div className="w-16 h-16 bg-gradient-to-br from-amber-500/20 to-purple-600/20 rounded-2xl flex items-center justify-center border border-white/10">
          <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-white mb-2">OmniAI Aggregator</h2>
          <p className="max-w-md">Compare ChatGPT, Claude, Gemini, and Grok in real-time. Select a model or use "All Models" for a multi-perspective comparison.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-8">
      {messages.map((msg) => (
        <div key={msg.id} className="max-w-5xl mx-auto space-y-4">
          {/* User Message */}
          {msg.role === 'user' && (
            <div className="flex justify-end">
              <div className="bg-neutral-800/80 px-4 py-2.5 rounded-2xl rounded-tr-none text-white max-w-[80%] shadow-sm border border-white/5">
                {msg.content}
              </div>
            </div>
          )}

          {/* Assistant Single Response */}
          {msg.role === 'assistant' && !msg.comparisonResults && (
            <div className="flex flex-col space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                {MODEL_CONFIGS[msg.model as keyof typeof MODEL_CONFIGS]?.icon("w-3 h-3")}
                {MODEL_CONFIGS[msg.model as keyof typeof MODEL_CONFIGS]?.name}
              </div>
              <div className="bg-neutral-900/40 p-5 rounded-2xl border border-white/5 shadow-xl prose prose-invert max-w-none prose-sm leading-relaxed">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
            </div>
          )}

          {/* Comparison View */}
          {msg.role === 'assistant' && msg.comparisonResults && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-500">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  Multi-Model Comparison Analysis
                </div>
                {!msg.isSynthesized && (
                  <button 
                    onClick={() => onSynthesize(msg.id)}
                    className="text-xs bg-white text-black px-3 py-1 rounded-full font-bold hover:bg-neutral-200 transition-colors"
                  >
                    Generate Best Answer (Synthesized)
                  </button>
                )}
              </div>

              {msg.queryAnalysis && (
                <div className="bg-cyan-500/10 border border-cyan-500/20 p-3 rounded-lg text-xs text-cyan-300">
                  <strong>AI Analysis:</strong> This is a {msg.queryAnalysis.category} prompt. Recommended model: {msg.queryAnalysis.recommendedModel}.
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Fix: Explicitly type res as ComparisonResponse to resolve 'unknown' property errors */}
                {Object.values(msg.comparisonResults).map((res: ComparisonResponse) => {
                  const config = MODEL_CONFIGS[res.model as keyof typeof MODEL_CONFIGS];
                  return (
                    <div key={res.model} className={`flex flex-col bg-neutral-900/50 border ${config.borderColor} rounded-xl overflow-hidden group hover:border-white/20 transition-all`}>
                      <div className={`p-3 border-b ${config.borderColor} ${config.bgColor} flex items-center justify-between`}>
                        <div className={`flex items-center gap-2 text-xs font-bold ${config.color}`}>
                          {config.icon("w-3.5 h-3.5")}
                          {config.name}
                        </div>
                        <div className="flex gap-1">
                          {[1,2,3].map(i => <div key={i} className={`w-1 h-1 rounded-full ${config.color} bg-current opacity-40`} />)}
                        </div>
                      </div>
                      
                      <div className="p-4 flex-1 text-xs leading-relaxed text-neutral-300 custom-scrollbar overflow-y-auto max-h-[300px]">
                        <ReactMarkdown>{res.text}</ReactMarkdown>
                      </div>

                      <div className="p-3 bg-black/20 border-t border-white/5">
                        <div className="flex flex-wrap gap-1 mb-3">
                          {res.strengths.map(s => (
                            <span key={s} className="bg-neutral-800 text-[10px] px-2 py-0.5 rounded text-neutral-400 border border-white/5">
                              {s}
                            </span>
                          ))}
                        </div>
                        <div className="space-y-1">
                          {Object.entries(res.metrics).map(([key, val]) => (
                            <div key={key} className="flex items-center justify-between text-[10px]">
                              <span className="capitalize text-neutral-500">{key}</span>
                              <div className="flex gap-0.5">
                                {Array.from({length: 5}).map((_, i) => (
                                  /* Fix: Type cast 'val' to number for arithmetic operations */
                                  <div key={i} className={`w-2 h-1 rounded-sm ${i < ((val as number)/2) ? config.color + ' bg-current' : 'bg-neutral-800'}`} />
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {msg.isSynthesized && (
                <div className="bg-gradient-to-r from-amber-500/10 to-purple-600/10 border border-amber-500/30 p-6 rounded-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5">
                    <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z"/></svg>
                  </div>
                  <div className="flex items-center gap-2 text-amber-500 text-sm font-bold mb-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>
                    OMNI BEST ANSWER (Synthesized)
                  </div>
                  <div className="prose prose-invert max-w-none leading-relaxed text-sm">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
      {isLoading && (
        <div className="max-w-5xl mx-auto flex items-center gap-3 text-neutral-500 italic text-sm p-4 animate-pulse">
          <div className="flex space-x-1">
             <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full animate-bounce [animation-delay:-0.3s]" />
             <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full animate-bounce [animation-delay:-0.15s]" />
             <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full animate-bounce" />
          </div>
          Aggregating intelligence from multi-model cluster...
        </div>
      )}
    </div>
  );
};

export default MessageList;
