import React from 'react';
import { Clock, ChevronRight } from 'lucide-react';

interface HistoryPanelProps {
  history: string[];
  onSelect: (url: string) => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelect }) => {
  if (history.length === 0) return null;

  return (
    <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Clock className="text-gray-400 w-5 h-5" />
          <h2 className="text-lg font-bold text-gray-900">Histórico Recente</h2>
        </div>
        <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">{history.length} itens</span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {history.map((url, index) => (
          <button
            key={index}
            onClick={() => onSelect(url)}
            className="group relative aspect-square rounded-xl overflow-hidden bg-gray-100 border border-gray-100 hover:border-orange-500 transition-all"
          >
            <img src={url} alt={`Histórico ${index}`} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <ChevronRight className="text-white w-6 h-6" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
