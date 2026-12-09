
import { CheckCircle2, Clock3, LoaderCircle, Trash2, XCircle } from "lucide-react";
import type { FileImage } from "../../features/files/filesTypes";

interface ImageItemProps {
  image: FileImage;
  isSelected: boolean;
  onSelect: (imageId: string) => void;
  onDelete: (imageId: string) => void;
}

/**
 * Affiche une image importée et les informations liées à son extraction.
 */
export default function ImageItem({
  image,
  isSelected,
  onSelect,
  onDelete,
}: ImageItemProps) {
  /**
   * Retourne l'icône correspondant au statut d'extraction.
   */
  const renderStatusIcon = () => {
    switch (image.status) {
      case "processing":
        return <LoaderCircle size={14} className="image-item__status-icon image-item__status-icon--processing" />;

      case "completed":
        return <CheckCircle2 size={14} className="image-item__status-icon image-item__status-icon--completed" />;

      case "error":
        return <XCircle size={14} className="image-item__status-icon image-item__status-icon--error" />;

      default:
        return <Clock3 size={14} className="image-item__status-icon image-item__status-icon--idle" />;
    }
  };

  /**
   * Retourne le libellé correspondant au statut d'extraction.
   */
  const getStatusLabel = () => {
    switch (image.status) {
      case "processing":
        return "En cours";

      case "completed":
        return "Terminé";

      case "error":
        return "Erreur";

      default:
        return "En attente";
    }
  };

  return (
    <div
      className={`image-item ${isSelected ? "image-item--selected" : ""}`}
    >
      <button
        type="button"
        className="image-item__select"
        onClick={() => onSelect(image.id)}
        aria-pressed={isSelected}
      >
        <img
          className="image-item__thumbnail"
          src={image.previewUrl}
          alt=""
        />

        <div className="image-item__content">
          <span className="image-item__name" title={image.name}>
            {image.name}
          </span>

          <div className="image-item__details">
            <span className={`image-item__status image-item__status--${image.status}`}>
              {renderStatusIcon()}
              {getStatusLabel()}
            </span>

            <span className="image-item__row-count">
              {image.extractedRows.length} ligne(s)
            </span>
          </div>
        </div>
      </button>

      <button
        type="button"
        className="image-item__delete"
        onClick={() => onDelete(image.id)}
        aria-label={`Supprimer ${image.name}`}
        title="Supprimer l'image"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}
