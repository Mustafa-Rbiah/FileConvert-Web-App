
export enum ToolType {
  IMAGE = 'IMAGE',
  DOCUMENT = 'DOCUMENT',
  MEDIA = 'MEDIA'
}

export interface ConversionState {
  file: File | null;
  isProcessing: boolean;
  isCompleted: boolean;
  resultUrl: string | null;
  error: string | null;
}

export type ImageFormat = 'jpg' | 'png' | 'webp' | 'gif' | 'pdf';
export type DocFormat = 'pdf' | 'png' | 'jpg' | 'docx' | 'pptx' | 'xlsx' | 'csv' | 'txt';

export interface ImageOptions {
  format: ImageFormat;
  width: number;
  height: number;
  maintainAspectRatio: boolean;
}

export interface DocOptions {
  format: DocFormat;
}
