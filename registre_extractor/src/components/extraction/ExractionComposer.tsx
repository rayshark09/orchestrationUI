
import { useRef, useState } from "react";

import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { Trash2 } from "lucide-react";

import {
  addImages,
  updateFileSchema,
  updateImageStatus,
  setImageExtractionResults,
  selectImage,
} from "../../features/files/filesSlices";

import {
  selectSelectedFileId,
  selectSelectedImageId,
  selectSelectedFileSchema,
  selectSelectedFileImageCount,
} from "../../features/files/filesSelectors";

import type {
  ColumnType,
  ExtractedRow,
  FileImage,
  FileSchema,
} from "../../features/files/filesTypes";

import ImageUploader from "./ImageUploader";
import SchemaBuilder from "./SchemaBuilder";

// URL provisoire : à remplacer par l'URL de ta Lambda.
const API_URL = "https://exemple.com";

interface LambdaResponse {
  schema: {
    header: string;
    type: ColumnType;
  }[];
  rows: ExtractedRow[];
}

const columnTypes: ColumnType[] = [
  "string",
  "number",
  "date",
  "heure",
];

/**
 * Convertit un fichier image en chaîne Base64.
 */
function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("Impossible de lire l'image."));
        return;
      }

      const base64 = reader.result.split(",")[1];

      if (!base64) {
        reject(new Error("Conversion Base64 invalide."));
        return;
      }

      resolve(base64);
    };

    reader.onerror = () => {
      reject(new Error("Erreur lors de la lecture de l'image."));
    };

    reader.readAsDataURL(file);
  });
}

/**
 * Vérifie la structure générale de la réponse Lambda.
 */
function isLambdaResponse(data: unknown): data is LambdaResponse {
  if (!data || typeof data !== "object") return false;

  const result = data as Record<string, unknown>;

  if (!Array.isArray(result.schema) || !Array.isArray(result.rows)) {
    return false;
  }

  const validSchema = result.schema.every((column) => {
    if (!column || typeof column !== "object") return false;

    const item = column as Record<string, unknown>;

    return (
      typeof item.header === "string" &&
      item.header.trim().length > 0 &&
      typeof item.type === "string" &&
      columnTypes.includes(item.type as ColumnType)
    );
  });

  if (!validSchema) return false;

  return result.rows.every(
    (row) =>
      row !== null &&
      typeof row === "object" &&
      !Array.isArray(row)
  );
}

/**
 * Vérifie que le schéma retourné correspond exactement
 * au schéma envoyé à la Lambda.
 */
function validateReturnedSchema(
  expected: FileSchema,
  received: LambdaResponse["schema"]
): boolean {
  const expectedEntries = Object.entries(expected);

  if (expectedEntries.length !== received.length) return false;

  const receivedHeaders = new Set(
    received.map((column) => column.header)
  );

  // Vérifie les doublons dans les colonnes retournées.
  if (receivedHeaders.size !== received.length) return false;

  return expectedEntries.every(([header, type]) => {
    const column = received.find(
      (item) => item.header.toLowerCase() === header.toLowerCase()
    );

    return column?.type.toLowerCase() === type.toLowerCase();
  });
}




const simulateApiCall = (success: boolean): Promise<LambdaResponse> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {

      if (!success) {
        reject(new Error("Erreur serveur"));
        return;
      }

      resolve({
        schema: [
          { header: "nom", type: "string" },
          { header: "age", type: "number" },
        ],
        rows: [
          { nom: "Ali", age: 25 },
          { nom: "Fatou", age: 30 },
        ],
      });
    }, 2000);
  });
};

function ExtractionComposer() {
  const dispatch = useAppDispatch();

  const fileId = useAppSelector(selectSelectedFileId);
  const schema = useAppSelector(selectSelectedFileSchema);
  const imageCount = useAppSelector(selectSelectedFileImageCount);

  // Pour cette version on ne traite le fichier que lors de l'extraction
  // après on supprime


  const [imageId, setImageId] = useState<string | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [currentSchema, setCurrentSchema] = useState<FileSchema | null>(schema)
  const [isExtracting, setIsExtracting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);


  /**
   * Enregistre l'image et son fichier original.
   */
  const handleUpload = (image: FileImage, file: File) => {
    if (!fileId) return;

    setFile(file)
    setImageId(image.id)

    dispatch(
      addImages({
        fileId,
        images: [image],
      })
    );

    dispatch(
      selectImage({
        fileId,
        imageId: image.id,
      })
    );

    setErrorMessage(null);
  };

  /**
   * Met à jour le schéma du fichier sélectionné.
   */
  const handleSchemaChange = (newSchema: FileSchema) => {
    setCurrentSchema(newSchema)
  };

  /**
   * Lance l'extraction auprès de la Lambda.
   */
  const handleExtraction = async () => {

    if (!fileId || !imageId) {
      setErrorMessage("Veilez selectionner un fichier");
      return;
    }

    if (!currentSchema || Object.keys(currentSchema).length === 0) {
      setErrorMessage("Le schéma ne peut pas être vide.");
      return;
    }

    const originalFile = file

    if (!originalFile) {
      setErrorMessage(
        "Le fichier original est introuvable. Veillez importer à nouveau cette image"
      );
      return;
    }

    if (isExtracting) return;

    setIsExtracting(true);
    setErrorMessage(null);

    dispatch(
      updateImageStatus({
        fileId,
        imageId,
        status: "processing",
      })
    );

    try {
    //   const imageBase64 = await fileToBase64(originalFile);

    //   const response = await fetch(API_URL, {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({
    //       image: imageBase64,
    //       schema,
    //     }),
    //   });
    
    //   if (!response.ok) {
        //     throw new Error(
            //       `Erreur serveur : ${response.status} ${response.statusText}`
            //     );
            //   }
            
            //   const result: unknown = await response.json();
      const response = await simulateApiCall(true)
      const result = response
            
      if (!isLambdaResponse(result)) {
        throw new Error("La réponse de la Lambda possède un format invalide.");
      }

      if (!validateReturnedSchema(currentSchema, result.schema)) {
        throw new Error(
          "Le schéma retourné par la Lambda ne correspond pas au schéma demandé."
        );
      }

      // On enregistre uniquement les lignes après validation complète.
      dispatch(
        setImageExtractionResults({
          fileId,
          imageId,
          rows: result.rows,
        })
      );
      dispatch(
        updateFileSchema({
            fileId: fileId,
            schema: currentSchema,
        })
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Une erreur inconnue est survenue.";

      setErrorMessage(message);

      dispatch(
        updateImageStatus({
          fileId,
          imageId,
          status: "error",
        })
      );
    } finally {
      setIsExtracting(false);
      setImageId(null);
      setFile(null);
    }
  };

  if (!fileId) {
    return (
      <section className="extraction-composer">
        <div className="extraction-composer__placeholder">
            <p>Sélectionne un fichier pour commencer.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="extraction-composer">
      <div className="extraction-composer__content">
        <ImageUploader onUpload={handleUpload} disabled={imageCount >= 2} />


        <SchemaBuilder
          schema={currentSchema ?? {}}
          onChange={handleSchemaChange}
          disabled = {(schema !== null && Object.keys(schema).length > 0)}
        />
      </div>

      {errorMessage && (
        <div
          className="extraction-composer__error"
          role="alert"
        >
          <p>{errorMessage}</p>

          <button
            type="button"
            onClick={() => setErrorMessage(null)}
            aria-label="Fermer le message d'erreur"
          >
            <Trash2 size={15}/>
          </button>
        </div>
      )}

      <button
        type="button"
        className="extraction-composer__button"
        onClick={handleExtraction}
        disabled={!imageId || !currentSchema || isExtracting || imageCount > 2}
      >
        {isExtracting ? "Extraction en cours..." : "Extraire"}
      </button>
    </section>
  );
}

export default ExtractionComposer;
