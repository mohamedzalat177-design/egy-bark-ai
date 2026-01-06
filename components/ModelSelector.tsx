
import React from 'react';
import { AIModel } from '../types';
import { MODEL_CONFIGS } from '../constants';

interface ModelSelectorProps {
  activeModel: AIModel;
  onSelect: (model: AIModel) => void;
  disabled?: boolean;
}

const ModelSelector: React.FC<ModelSelectorProps> = ({ activeModel, onSelect, disabled }) => {
  const models = Object.values(AIModel);

  return (
    <div className="flex flex-wrap gap-2 p-4 bg-neutral-900/50 border-b border-white/5 sticky top-0 z-20">
      {models.map((model) => {
        const config = MODEL_CONFIGS[model as keyof typeof MODEL_CONFIGS];
        const isActive = activeModel === model;
        
        return (
          <button
            key={model}
            disabled={disabled}
            onClick={() => onSelect(model as AIModel)}
            className={`
              flex items-center gap-2 px-3 py-1.5 rounded-full transition-all text-xs font-medium border
              ${isActive 
                ? `${config.bgColor} ${config.borderColor} ${config.color} border-current ring-1 ring-current/20` 
                : 'bg-transparent border-white/10 text-neutral-400 hover:border-white/20 hover:text-white'}
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            {config.icon("w-3.5 h-3.5")}
            {config.name}
          </button>
        );
      })}
    </div>
  );
};

export default ModelSelector;
