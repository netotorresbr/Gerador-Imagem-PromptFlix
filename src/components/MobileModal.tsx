import React from 'react';
import { ImageFormat } from '../types';
import { X, Download, Edit3, Plus, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MobileModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string | null;
  onDownload: (format: ImageFormat) => void;
  onEdit: () => void;
  onNewImage: () => void;
  onGenerateVariation: () => void;
}

export const MobileModal: React.FC<MobileModalProps> = ({
  isOpen, onClose, imageUrl, onDownload, onEdit, onNewImage, onGenerateVariation
}) => {
  if (!isOpen || !imageUrl) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/90 flex flex-col p-4 md:hidden"
      >
        <div className="flex justify-between items-center mb-4">
          <button onClick={onClose} className="p-2 text-white">
            <X className="w-6 h-6" />
          </button>
          <div className="flex gap-2">
            <button onClick={onGenerateVariation} className="p-2 bg-white/10 text-white rounded-lg">
                <RefreshCw className="w-5 h-5" />
            </button>
            <button onClick={() => onDownload('png')} className="p-2 bg-orange-500 text-white rounded-lg">
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center overflow-hidden rounded-2xl">
          <img src={imageUrl} alt="Preview" className="max-w-full max-h-full object-contain" />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            onClick={onEdit}
            className="flex items-center justify-center gap-2 py-4 bg-white/10 text-white rounded-2xl font-bold"
          >
            <Edit3 className="w-5 h-5" />
            <span>Editar</span>
          </button>
          <button
            onClick={onNewImage}
            className="flex items-center justify-center gap-2 py-4 bg-orange-500 text-white rounded-2xl font-bold"
          >
            <Plus className="w-5 h-5" />
            <span>Nova</span>
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
