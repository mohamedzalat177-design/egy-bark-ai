
import React from 'react';

export const MODEL_CONFIGS = {
  CHATGPT: {
    name: 'ChatGPT-4o',
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/30',
    icon: (className?: string) => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5153-4.9022 6.0462 6.0462 0 0 0-3.9998-2.8271 6.0417 6.0417 0 0 0-5.6928 1.5419 6.0711 6.0711 0 0 0-4.1923 0 6.0417 6.0417 0 0 0-5.6928-1.5419 6.0462 6.0462 0 0 0-3.9998 2.8271 5.9847 5.9847 0 0 0-.5153 4.9022 6.0436 6.0436 0 0 0 1.5419 5.6928 5.9847 5.9847 0 0 0 .5153 4.9022 6.0462 6.0462 0 0 0 3.9998 2.8271 6.0312 6.0312 0 0 0 3.5658-.3236 6.0504 6.0504 0 0 0 4.3928 0 6.0312 6.0312 0 0 0 3.5658.3236 6.0462 6.0462 0 0 0 3.9998-2.8271 5.9847 5.9847 0 0 0 .5153-4.9022 6.0436 6.0436 0 0 0-1.5419-5.6928zM12 10.8153l-3.213-1.8551a.301.301 0 0 1-.1505-.2607V5.0117a3.3436 3.3436 0 0 1 1.6718-2.8956 3.341 3.341 0 0 1 3.3824 0 3.3436 3.3436 0 0 1 1.6718 2.8956v3.6878a.301.301 0 0 1-.1505.2607L12 10.8153z"/></svg>
    )
  },
  CLAUDE: {
    name: 'Claude 3.5 Sonnet',
    color: 'text-orange-400',
    bgColor: 'bg-orange-400/10',
    borderColor: 'border-orange-400/30',
    icon: (className?: string) => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
    )
  },
  GEMINI: {
    name: 'Gemini 2.0 Flash',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    icon: (className?: string) => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z"/></svg>
    )
  },
  GROK: {
    name: 'Grok-2',
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    icon: (className?: string) => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
    )
  },
  ALL: {
    name: 'All Models (Omni)',
    color: 'text-amber-500',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/30',
    icon: (className?: string) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3v19M5 8l7-5 7 5M5 16l7 5 7-5"/></svg>
    )
  },
  AUTO: {
    name: 'Smart Selection',
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-400/10',
    borderColor: 'border-cyan-400/30',
    icon: (className?: string) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
    )
  }
};
