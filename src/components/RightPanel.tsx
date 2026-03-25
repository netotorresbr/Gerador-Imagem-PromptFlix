import React from 'react';
import { ViewState, ImageFormat } from '../types';
import { Download, Edit3, RefreshCw, Image as ImageIcon, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RightPanelProps {
  viewState: ViewState;
  generatedImage: string | null;
  comparisonImage: string | null;
  onEdit: () => void;
  onDownload: (format: ImageFormat) => void;
  onGenerateVariation: () => void;
}

export const RightPanel: React.FC<RightPanelProps> = ({
  viewState, generatedImage, comparisonImage, onEdit, onDownload, onGenerateVariation
}) => {
  const [showDownloadMenu, setShowDownloadMenu] = React.useState(false);

  return (
    <div className="bg-white rounded-3xl shadow-xl p-6 flex flex-col gap-6 min-h-[600px] border border-gray-100 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Resultado</h2>
        {generatedImage && (
          <div className="flex gap-2">
            <button
              onClick={onGenerateVariation}
              className="p-2.5 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-all"
              title="Gerar Variação"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
            <div className="relative">
              <button
                onClick={() => setShowDownloadMenu(!showDownloadMenu)}
                className="flex items-center gap-2 px-4 py-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-all font-semibold text-sm"
              >
                <Download className="w-4 h-4" />
                <span>Baixar</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <AnimatePresence>
                {showDownloadMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-32 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 py-2"
                  >
                    {(['png', 'jpeg', 'webp'] as ImageFormat[]).map(format => (
                      <button
                        key={format}
                        onClick={() => {
                          onDownload(format);
                          setShowDownloadMenu(false);
                        }}
                        className="w-full px-4 py-2 text-left text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-orange-500 transition-all"
                      >
                        .{format.toUpperCase()}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 flex items-center justify-center bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 relative overflow-hidden">
        {viewState === 'placeholder' && (
          <div className="flex flex-col items-center gap-4 text-gray-400">
            <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-sm">
              <ImageIcon className="w-10 h-10" />
            </div>
            <p className="text-sm font-medium">Sua criação aparecerá aqui</p>
          </div>
        )}

        {viewState === 'loading' && (
          <div className="flex flex-col items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 border-4 border-orange-100 border-t-orange-500 rounded-full animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-orange-500 animate-pulse" />
              </div>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900">Inventando...</p>
              <p className="text-sm text-gray-500">A IA está processando sua ideia</p>
            </div>
          </div>
        )}

        {viewState === 'image' && generatedImage && (
          <div className="w-full h-full flex flex-col md:flex-row gap-4 p-4">
            {comparisonImage && (
              <div className="flex-1 flex flex-col gap-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Antes</span>
                <img src={comparisonImage} alt="Antes" className="w-full h-full object-contain rounded-xl shadow-lg" />
              </div>
            )}
            <div className="flex-1 flex flex-col gap-2">
              <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">{comparisonImage ? 'Depois' : 'Resultado'}</span>
              <img src={generatedImage} alt="Gerada" className="w-full h-full object-contain rounded-xl shadow-lg" />
            </div>
          </div>
        )}
      </div>

      {viewState === 'image' && (
        <div className="flex justify-center gap-4">
          <button
            onClick={onEdit}
            className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-100 rounded-2xl text-sm font-bold text-gray-600 hover:border-orange-200 hover:text-orange-500 transition-all"
          >
            <Edit3 className="w-4 h-4" />
            <span>Refinar Prompt</span>
          </button>
        </div>
      )}
    </div>
  );
};

const Sparkles = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
    <path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
  </svg>
);
