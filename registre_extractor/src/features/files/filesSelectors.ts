
import { createSelector } from "@reduxjs/toolkit";

import type { RootState } from "../../app/store";

/**
 * Sélectionne l'ensemble des fichiers.
 */
export const selectAllFiles = (state: RootState) =>
  state.files.items;

/**
 * Sélectionne l'identifiant du fichier actuellement sélectionné.
 */
export const selectSelectedFileId = (state: RootState) =>
  state.files.selectedFileId;
/**
 * Sélectionne l'identifiant du fichier actuellement sélectionné.
 */
export const selectSelectedImageId = (state: RootState) =>
  state.files.selectedImageId;

/**
 * Sélectionne le fichier actuellement sélectionné.
 */
export const selectSelectedFile = createSelector(
  [selectAllFiles, selectSelectedFileId],
  (files, selectedFileId) =>
    files.find((file) => file.id === selectedFileId) ?? null
);
/**
 * Sélectionne l'image actuellement selectionné'.
 */
export const selectSelectedImage = createSelector(
  [selectSelectedFile, selectSelectedImageId],
  (file, selectedImageId) => {
    if (!selectedImageId || !file) return null;
    const image = file.images.find((image) => image.id === selectedImageId) ?? null
    return image
  }
);

/**
 * Sélectionne les images du fichier actuellement sélectionné.
 */
export const selectSelectedFileImages = createSelector(
  [selectSelectedFile],
  (file) => file?.images ?? []
);

/**
 * Sélectionne les résultats d'extraction du fichier actuellement sélectionné.
 * Les résultats de toutes les images sont regroupés dans un seul tableau.
 */
export const selectAllExtractedRows = createSelector(
  [selectSelectedFileImages],
  (images) =>
    images.flatMap((image) => image.extractedRows)
);

/**
 * Sélectionne le schéma du fichier actuellement sélectionné.
 */
export const selectSelectedFileSchema = createSelector(
  [selectSelectedFile],
  (file) => file?.schema ?? null
);

/**
 * Sélectionne le nombre total d'images du fichier actuellement sélectionné.
 */
export const selectSelectedFileImageCount = createSelector(
  [selectSelectedFileImages],
  (images) => images.length
);

/**
 * Sélectionne le nombre total de lignes extraites du fichier actuellement sélectionné.
 */
export const selectSelectedFileRowCount = createSelector(
  [selectAllExtractedRows],
  (rows) => rows.length
);

/**
 * Sélectionne le nombre d'images actuellement en cours d'extraction.
 */
export const selectProcessingImagesCount = createSelector(
  [selectSelectedFileImages],
  (images) =>
    images.filter((image) => image.status === "processing").length
);

/**
 * Vérifie si toutes les images du fichier sélectionné ont terminé leur traitement.
 */
export const selectAreAllImagesProcessed = createSelector(
  [selectSelectedFileImages],
  (images) =>
    images.length > 0 &&
    images.every(
      (image) =>
        image.status === "completed" || image.status === "error"
    )
);
