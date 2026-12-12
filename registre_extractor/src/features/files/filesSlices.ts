
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import heroImage from "../../assets/react.svg";
import { MAX_FILES } from "./filesConstants";

import type {
  FileImage,
  FileSchema,
  FileItem,
  FilesState,
  ExtractedRow,
  ExtractionStatus,
} from "./filesTypes";

const image : FileImage = {
  id:"Aztry",
  name:"image test",
  previewUrl:heroImage,
  status: "completed",
  extractedRows: [{"nom":"Elie", "prenom":"Clair"}],
}  
const image2 : FileImage = {
  id:"Aztro",
  name:"image test 2 ",
  previewUrl:heroImage,
  status: "error",
  extractedRows: [{"nom":"hury", "prenom":"Up"}],
}
const images = [image, image2]

const _files1: FileItem = {
  id: "Oiter",
  name:"fichier de test 1",
  schema: {"nom":"string", "age":"number"},
  images: images,
  createdAt: new Date().toISOString(),
  updatedAt: "",
}
const _files2: FileItem = {
  id: "Oitur",
  name:"fichier de test 2",
  schema: {"nom":"string", "age":"number"},
  images: images,
  createdAt: new Date().toISOString(),
  updatedAt: "",
}



/**
 * État initial du slice des fichiers.
 */
const initialState: FilesState = {
  items: [],
  selectedFileId: null,
  selectedImageId: null
};

const filesSlice = createSlice({
  name: "files",
  initialState,
  reducers: {
    /**
     * Ajoute un nouveau fichier et le sélectionne automatiquement.
     */
    addFile: (state, action: PayloadAction<FileItem>) => {
      const newFile = action.payload;
      // pour des raisons de test on limite le nombre de fichier à 2
      if (state.items.length >= MAX_FILES) return;
      state.items.push(newFile);
      state.selectedFileId = newFile.id;
    },

    /**
     * Supprime un fichier et sélectionne un autre fichier si nécessaire.
     */
    removeFile: (state, action: PayloadAction<{
      fileId: string;
      selectedImageId: string | null;
    }>) => {
      const {fileId, selectedImageId} = action.payload;

      if (state.items.find((file) => file.id === fileId)?.images.some(
          (image) => image.id === selectedImageId
      )){
        if (state.selectedFileId === fileId){
          state.selectedImageId = null;
        }
      }

      state.items = state.items.filter(
        (file) => file.id !== fileId
      );

      if (state.selectedFileId === fileId) {
        state.selectedFileId = state.items[0]?.id ?? null;
      }
    },

    /**
     * Sélectionne un fichier à partir de son identifiant.
     */
    selectFile: (state, action: PayloadAction<{
      fileId: string;
      selectedImageId: string | null;
    }>) => {
      const { fileId, selectedImageId } = action.payload;

      if (state.items.find((file) => file.id === fileId)?.images.some(
          (image) => image.id === selectedImageId
      )){
        if (state.selectedFileId !== fileId){
          state.selectedImageId = null;
        }
      }
      if (fileId === null || state.items.some(
        (file) => file.id === fileId
      )) {
        state.selectedFileId = fileId;
      }
    },
    updateFileSchema(
      state,
      action: PayloadAction<{
        fileId: string;
        schema: FileSchema;
      }>
    ) {
      const file = state.items.find(
        (item) => item.id === action.payload.fileId
      );

      if (!file) return;

      file.schema = action.payload.schema;
      file.updatedAt = new Date().toISOString();
    },
    /**
     * selectionne une image à partir de son identifiant ainsi ue celui du fichier
     */
    selectImage: (state, action: PayloadAction<{
      fileId: string;
      imageId: string | null;
    }>) => {
      const { fileId, imageId } = action.payload
      if (!imageId){
        state.selectedImageId = null;
      }
      if (!state.selectedFileId) return;
      if (fileId !== state.selectedFileId) return;
      const file = state.items.find((file) => file.id === fileId)
      const image = file?.images.find((image) => image.id === imageId)
      if (!image) return;
      state.selectedImageId = imageId;

    },

    /**
     * Ajoute une ou plusieurs images à un fichier.
     */
    addImages: (
      state,
      action: PayloadAction<{
        fileId: string;
        images: FileImage[];
      }>
    ) => {
      const { fileId, images } = action.payload;

      const file = state.items.find(
        (item) => item.id === fileId
      );

      if (!file) return;

      file.images.push(...images);
      file.updatedAt = new Date().toISOString();
    },

    /**
     * Supprime une image et ses résultats d'extraction.
     */
    removeImage: (
      state,
      action: PayloadAction<{
        fileId: string;
        imageId: string;
        selectedImageId:string | null;
      }>
    ) => {
      const { fileId, imageId, selectedImageId } = action.payload;

      const file = state.items.find(
        (item) => item.id === fileId
      );

      if (!file) return;

      file.images = file.images.filter(
        (image) => image.id !== imageId
      );
      if (imageId === selectedImageId) {
        state.selectedImageId = null;
      }

      file.updatedAt = new Date().toISOString();
    },

    /**
     * Modifie le statut de traitement d'une image.
     */
    updateImageStatus: (
      state,
      action: PayloadAction<{
        fileId: string;
        imageId: string;
        status: ExtractionStatus;
      }>
    ) => {
      const { fileId, imageId, status } = action.payload;

      const file = state.items.find(
        (item) => item.id === fileId
      );

      if (!file) return;

      const image = file.images.find(
        (item) => item.id === imageId
      );

      if (!image) return;

      image.status = status;
      file.updatedAt = new Date().toISOString();
    },

    /**
     * Remplace les résultats d'extraction d'une image.
     */
    setImageExtractionResults: (
      state,
      action: PayloadAction<{
        fileId: string;
        imageId: string;
        rows: ExtractedRow[];
      }>
    ) => {
      const { fileId, imageId, rows } = action.payload;

      const file = state.items.find(
        (item) => item.id === fileId
      );

      if (!file) return;

      const image = file.images.find(
        (item) => item.id === imageId
      );

      if (!image) return;

      image.extractedRows = rows;
      image.status = "completed";
      file.updatedAt = new Date().toISOString();
    },
  },
});

export const {
  addFile,
  removeFile,
  updateFileSchema,
  selectFile,
  selectImage,
  addImages,
  removeImage,
  updateImageStatus,
  setImageExtractionResults,
} = filesSlice.actions;

export default filesSlice.reducer;
