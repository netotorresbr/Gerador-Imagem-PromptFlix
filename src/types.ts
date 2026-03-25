export type AppMode = 'create' | 'edit';

export type CreateFunction = 'free' | 'thumbnail';

export type EditFunction = 'add-remove' | 'compose' | 'retouch' | 'style';

export type ViewState = 'placeholder' | 'loading' | 'image';

export interface ImageData {
  file: File;
  previewUrl: string;
}

export type AspectRatio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';

export type ImageFormat = 'png' | 'jpeg' | 'webp';

export type RetouchStyle = 'none' | 'face' | 'colors' | 'sharpen';

export type StyleFunctionStyle = 'none' | 'anime' | 'oil' | 'sketch' | 'pixel';

export type CreateStyle = 'cinematic' | '8k' | 'realistic' | 'illustration';
