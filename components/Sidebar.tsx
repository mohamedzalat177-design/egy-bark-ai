
import React from 'react';
import { ChatSession } from '../types';

interface SidebarProps {
  sessions: ChatSession[];
  currentId: string | null;
  onSelectSession: (id: string) => void;
  onNewSession: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ sessions, currentId, onSelectSession, onNewSession }) => {
  return (
    <aside className="w-64 bg-neutral-950 border-r border-white/5 flex flex-col h-full hidden md:flex">
      <div className="p-4">
        <button 
          onClick={onNewSession}
          className="w-full flex items-center justify-between gap-2 bg-neutral-900 border border-white/10 hover:border-white/20 p-3 rounded-xl transition-all group"
        >
          <span className="text-sm font-semibold">New Chat</span>
          <svg className="w-4 h-4 text-neutral-500 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar px-2 space-y-1">
        {sessions.map((session) => (
          <button
            key={session.id}
            onClick={() => onSelectSession(session.id)}
            className={`w-full text-left p-3 rounded-lg text-sm transition-all flex flex-col gap-1 border ${
              currentId === session.id 
                ? 'bg-amber-500/5 border-amber-500/20 text-white' 
                : 'bg-transparent border-transparent text-neutral-500 hover:bg-neutral-900 hover:text-neutral-300'
            }`}
          >
            <span className="truncate font-medium">{session.title}</span>
            <span className="text-[10px] opacity-60">
              {new Date(session.createdAt).toLocaleDateString()} • {session.messages.length} msgs
            </span>
          </button>
        ))}
      </div>

      <div className="p-4 border-t border-white/5 space-y-3">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-amber-500 flex items-center justify-center text-black font-bold text-xs">
            JD
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-white">Pro Developer</span>
            <span className="text-[10px] text-neutral-500">Tier: Unlimited</span>
          </div>
        </div>
        
        <div className="bg-neutral-900/50 p-2 rounded-lg text-[10px] text-neutral-500 border border-white/5">
          <div className="flex justify-between mb-1">
            <span>API Credits</span>
            <span>82%</span>
          </div>
          <div className="w-full h-1 bg-neutral-800 rounded-full overflow-hidden">
            <div className="w-[82%] h-full bg-amber-500" />
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
