
import {
  ChevronDown,
  ChevronRight,
  Folder,
  FolderOpen,
  Trash2,
} from "lucide-react";

import ImageList from "./ImageList";
import type { FileItem as FileItemType } from "../../features/files/filesTypes";

interface FileItemProps {
  file: FileItemType;
  isSelected: boolean;
  isExpanded: boolean;
  selectedImageId: string | null;
  onSelect: (fileId: string) => void;
  onToggle: (fileId: string) => void;
  onDelete: (fileId: string) => void;
  onSelectImage: (imageId: string) => void;
  onDeleteImage: (imageId: string) => void;
}

/**
 * Affiche un fichier et, lorsqu'il est déplié, ses images.
 */
export default function FileItem({
  file,
  isSelected,
  isExpanded,
  selectedImageId,
  onSelect,
  onToggle,
  onDelete,
  onSelectImage,
  onDeleteImage,
}: FileItemProps) {
  /**
   * Sélectionne le fichier sans modifier son état déplié/replié.
   */
  const handleSelect = () => {
    onSelect(file.id);
  };

  /**
   * Modifie l'état déplié/replié du fichier.
   */
  const handleToggle = () => {
    onToggle(file.id);
  };

  return (
    <div
      className={`file-item ${isSelected ? "file-item--selected" : ""}`}
    >
      <div className="file-item__header">
        <button
          type="button"
          className="file-item__toggle"
          onClick={handleToggle}
          aria-label={isExpanded ? "Replier le fichier" : "Déplier le fichier"}
          aria-expanded={isExpanded}
        >
          {isExpanded ? (
            <ChevronDown size={15} />
          ) : (
            <ChevronRight size={15} />
          )}
        </button>

        <button
          type="button"
          className="file-item__select"
          onClick={handleSelect}
          aria-pressed={isSelected}
        >
          {isExpanded ? (
            <FolderOpen size={17} />
          ) : (
            <Folder size={17} />
          )}

          <span className="file-item__name" title={file.name}>
            {file.name}
          </span>

          <span className="file-item__count">
            {file.images.length}
          </span>
        </button>

        <button
          type="button"
          className="file-item__delete"
          onClick={() => onDelete(file.id)}
          aria-label={`Supprimer ${file.name}`}
          title="Supprimer le fichier"
        >
          <Trash2 size={15} />
        </button>
      </div>

      {isExpanded && (
        <div className="file-item__content">
          <ImageList
            images={file.images}
            selectedImageId={selectedImageId}
            onSelect={onSelectImage}
            onDelete={onDeleteImage}
          />
        </div>
      )}
    </div>
  );
}
