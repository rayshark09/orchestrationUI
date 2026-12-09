
import type { FileItem } from "./filesTypes";

/**
 * Vérifie que le nom du fichier est valide.
 * Retourne un message d'erreur ou null si le nom est valide.
 */
export function validateFileName(name: string): string | null {
  const trimmedName = name.trim();

  if (!trimmedName) {
    return "Veuillez saisir un nom pour votre fichier.";
  }

  return null;
}

/**
 * Construit un nouveau fichier avec ses valeurs initiales.
 */
export function createFile(name: string): FileItem {
  const now = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    name: name.trim(),
    images: [],
    schema: {},
    createdAt: now,
    updatedAt: now,
  };
}
