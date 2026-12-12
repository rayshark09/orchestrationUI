
import type { FileImage } from "../files/filesTypes";

/**
 * Une ligne extraite enrichie de l'identifiant de son image d'origine.
 */
export interface TableRow {
  imageId: string;
  data: FileImage["extractedRows"][number];
}

/**
 * Regroupe les lignes de toutes les images en conservant leur provenance.
 */
export const buildTableRows = (images: FileImage[]): TableRow[] => {
  return images.flatMap((image) =>
    image.extractedRows.map((row) => ({
      imageId: image.id,
      data: row,
    }))
  );
};

/**
 * Formate une valeur inconnue pour son affichage dans le tableau.
 */
export const formatCellValue = (value: unknown): string => {
  if (value === null || value === undefined) {
    return "";
  }

  if (typeof value === "string") {
    return value;
  }

  if (typeof value === "number") {
    return Number.isFinite(value)
      ? new Intl.NumberFormat("fr-FR").format(value)
      : String(value);
  }

  if (typeof value === "boolean") {
    return value ? "Oui" : "Non";
  }

  if (typeof value === "bigint") {
    return String(value);
  }

  if (value instanceof Date) {
    return Number.isNaN(value.getTime())
      ? "Date invalide"
      : value.toLocaleDateString("fr-FR");
  }

  if (typeof value === "object") {
    try {
      return JSON.stringify(value) ?? String(value);
    } catch {
      return "[Objet non affichable]";
    }
  }

  return String(value);
};

/**
 * Détermine si une valeur est manquante.
 */
export const isMissingValue = (value: unknown): boolean => {
  return value === null || value === undefined;
};
