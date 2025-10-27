// src/types/models.ts

export interface Template {
  id: number;
  title: string;
  // opcionalno: opis, kategorija, tagovi...
  description?: string;
  tags?: string[];
}

export interface AiResult {
  original: string;
  simplified: string;
}

export interface User {
  id: string;
  displayName?: string;
  email?: string;
}

export interface AppError {
  code?: string | number;
  message: string;
  cause?: unknown;
}