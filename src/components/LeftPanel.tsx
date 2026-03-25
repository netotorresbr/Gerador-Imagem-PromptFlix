import React from 'react';
import { AppMode, CreateFunction, EditFunction, AspectRatio, RetouchStyle, StyleFunctionStyle, CreateStyle, ImageData } from '../types';
import { Upload, Image as ImageIcon, Wand2, Layers, Palette, Sparkles, Youtube, Maximize, ArrowLeft } from 'lucide-react';

interface LeftPanelProps {
  prompt: string;
  setPrompt: (v: string) => void;
  mode: AppMode;
  setMode: (v: AppMode) => void;
  createFn: CreateFunction;
  setCreateFn: (v: CreateFunction) => void;
  editFn: EditFunction;
  setEditFn: (v: EditFunction) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (v: AspectRatio) => void;
  retouchStyle: RetouchStyle;
  setRetouchStyle: (v: RetouchStyle) => void;
  styleFunctionStyle: StyleFunctionStyle;
  setStyleFunctionStyle: (v: StyleFunctionStyle) => void;
  createStyles: CreateStyle[];
  setCreateStyles: (v: CreateStyle[]) => void;
  image1: ImageData | null;
  setImage1: (v: ImageData | null) => void;
  image2: ImageData | null;
  setImage2: (v: ImageData | null) => void;
  onGenerate: () => void;
  isLoading: boolean;
  onBackToEdit: () => void;
}

export const LeftPanel: React.FC<LeftPanelProps> = ({
  prompt, setPrompt, mode, setMode, createFn, setCreateFn, editFn, setEditFn,
  aspectRatio, setAspectRatio, retouchStyle, setRetouchStyle,
  styleFunctionStyle, setStyleFunctionStyle, createStyles, setCreateStyles,
  image1, setImage1, image2, setImage2, onGenerate, isLoading, onBackToEdit
}) => {

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, slot: 1 | 2) => {
    const file = e.target.files?.[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      if (slot === 1) setImage1({ file, previewUrl });
      else setImage2({ file, previewUrl });
    }
  };

  const toggleCreateStyle = (style: CreateStyle) => {
    if (createStyles.includes(style)) {
      setCreateStyles(createStyles.filter(s => s !== style));
    } else {
      setCreateStyles([...createStyles, style]);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-6 flex flex-col gap-6 h-fit border border-gray-100">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="text-orange-500 w-6 h-6" />
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Invente com IA</h1>
      </div>

      <div className="flex p-1 bg-gray-100 rounded-2xl">
        <button
          onClick={() => setMode('create')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${mode === 'create' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
        >
          Criar
        </button>
        <button
          onClick={() => setMode('edit')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${mode === 'edit' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
        >
          Editar
        </button>
      </div>

      {mode === 'create' ? (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setCreateFn('free')}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${createFn === 'free' ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-gray-100 hover:border-gray-200 text-gray-600'}`}
            >
              <Wand2 className="w-5 h-5" />
              <span className="text-xs font-medium">Livre</span>
            </button>
            <button
              onClick={() => setCreateFn('thumbnail')}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${createFn === 'thumbnail' ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-gray-100 hover:border-gray-200 text-gray-600'}`}
            >
              <Youtube className="w-5 h-5" />
              <span className="text-xs font-medium">Thumbnail</span>
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">Estilos</label>
            <div className="flex flex-wrap gap-2">
              {(['cinematic', '8k', 'realistic', 'illustration'] as CreateStyle[]).map(style => (
                <button
                  key={style}
                  onClick={() => toggleCreateStyle(style)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${createStyles.includes(style) ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {style.charAt(0).toUpperCase() + style.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setEditFn('add-remove')}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${editFn === 'add-remove' ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-gray-100 hover:border-gray-200 text-gray-600'}`}
            >
              <Layers className="w-5 h-5" />
              <span className="text-xs font-medium">Add/Rem</span>
            </button>
            <button
              onClick={() => setEditFn('compose')}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${editFn === 'compose' ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-gray-100 hover:border-gray-200 text-gray-600'}`}
            >
              <Maximize className="w-5 h-5" />
              <span className="text-xs font-medium">Unir</span>
            </button>
            <button
              onClick={() => setEditFn('retouch')}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${editFn === 'retouch' ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-gray-100 hover:border-gray-200 text-gray-600'}`}
            >
              <Sparkles className="w-5 h-5" />
              <span className="text-xs font-medium">Retoque</span>
            </button>
            <button
              onClick={() => setEditFn('style')}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${editFn === 'style' ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-gray-100 hover:border-gray-200 text-gray-600'}`}
            >
              <Palette className="w-5 h-5" />
              <span className="text-xs font-medium">Estilo</span>
            </button>
          </div>
          
          {editFn === 'retouch' && (
             <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">Tipo de Retoque</label>
                <select 
                    value={retouchStyle} 
                    onChange={(e) => setRetouchStyle(e.target.value as RetouchStyle)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-orange-500"
                >
                    <option value="none">Nenhum</option>
                    <option value="face">Rosto</option>
                    <option value="colors">Cores</option>
                    <option value="sharpen">Nitidez</option>
                </select>
             </div>
          )}

          {editFn === 'style' && (
             <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">Estilo Artístico</label>
                <select 
                    value={styleFunctionStyle} 
                    onChange={(e) => setStyleFunctionStyle(e.target.value as StyleFunctionStyle)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-orange-500"
                >
                    <option value="none">Nenhum</option>
                    <option value="anime">Anime</option>
                    <option value="oil">Pintura a Óleo</option>
                    <option value="sketch">Esboço</option>
                    <option value="pixel">Pixel Art</option>
                </select>
             </div>
          )}
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-gray-700">Prompt</label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Descreva sua ideia aqui..."
          className="w-full h-32 p-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm resize-none outline-none focus:ring-2 focus:ring-orange-500 transition-all placeholder:text-gray-400"
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-700">Imagens de Referência</label>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative group">
              <input
                type="file"
                onChange={(e) => handleFileChange(e, 1)}
                className="hidden"
                id="file1"
                accept="image/*"
              />
              <label
                htmlFor="file1"
                className={`flex flex-col items-center justify-center aspect-square rounded-2xl border-2 border-dashed cursor-pointer transition-all ${image1 ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-gray-300 bg-gray-50'}`}
              >
                {image1 ? (
                  <img src={image1.previewUrl} alt="Preview" className="w-full h-full object-cover rounded-2xl" />
                ) : (
                  <>
                    <Upload className="w-6 h-6 text-gray-400 mb-2" />
                    <span className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Upload 1</span>
                  </>
                )}
              </label>
              {image1 && (
                <button onClick={() => setImage1(null)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowLeft className="w-3 h-3 rotate-45" />
                </button>
              )}
            </div>

            {(mode === 'edit' && editFn === 'compose') && (
              <div className="relative group">
                <input
                  type="file"
                  onChange={(e) => handleFileChange(e, 2)}
                  className="hidden"
                  id="file2"
                  accept="image/*"
                />
                <label
                  htmlFor="file2"
                  className={`flex flex-col items-center justify-center aspect-square rounded-2xl border-2 border-dashed cursor-pointer transition-all ${image2 ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-gray-300 bg-gray-50'}`}
                >
                  {image2 ? (
                    <img src={image2.previewUrl} alt="Preview" className="w-full h-full object-cover rounded-2xl" />
                  ) : (
                    <>
                      <Upload className="w-6 h-6 text-gray-400 mb-2" />
                      <span className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Upload 2</span>
                    </>
                  )}
                </label>
                {image2 && (
                  <button onClick={() => setImage2(null)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowLeft className="w-3 h-3 rotate-45" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-700">Proporção</label>
          <div className="grid grid-cols-5 gap-2">
            {(['1:1', '4:3', '3:4', '16:9', '9:16'] as AspectRatio[]).map(ratio => (
              <button
                key={ratio}
                onClick={() => setAspectRatio(ratio)}
                className={`py-2 rounded-xl text-[10px] font-bold transition-all ${aspectRatio === ratio ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {ratio}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={isLoading}
        className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg shadow-orange-200 transition-all flex items-center justify-center gap-2 ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600 active:scale-[0.98]'}`}
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            <span>Gerar Imagem</span>
          </>
        )}
      </button>
    </div>
  );
};
