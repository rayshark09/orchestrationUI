
/**
 * Supported data types for extraction columns.
 */
export type ColumnType =
  | "string"
  | "number"
  | "date"
  | "heure";

/**
 * Defines the columns and their expected data types.
 * Each key represents a column name.
 */
export type FileSchema = Record<string, ColumnType>;

/**
 * Represents an extracted row.
 * Each key corresponds to a column name in the schema.
 */
export type ExtractedRow = Record<string, unknown>;

/**
 * Represents an uploaded image associated with a file.
 */
export interface FileImage {
  id: string;
  name: string;
  previewUrl: string;
  status: ExtractionStatus;
  extractedRows: ExtractedRow[];
}

/**
 * Extraction status of a file.
 */
export type ExtractionStatus =
  | "idle"
  | "processing"
  | "completed"
  | "error";

/**
 * Represents a file and its associated extraction data.
 */
export interface FileItem {
  id: string;
  name: string;
  schema: FileSchema;
  images: FileImage[];
  createdAt: string;
  updatedAt: string;
}

/**
 * State managed by the files feature.
 */
export interface FilesState {
  items: FileItem[];
  selectedFileId: string | null;
  selectedImageId: string | null;
}
