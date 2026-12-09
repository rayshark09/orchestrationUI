
import { Images } from "lucide-react";
import ImageItem from "./ImageItem";
import type { FileImage } from "../../features/files/filesTypes";

interface ImageListProps {
  images: FileImage[];
  selectedImageId: string | null;
  onSelect: (imageId: string) => void;
  onDelete: (imageId: string) => void;
}

/**
 * Affiche la liste des images associées à un fichier.
 */
export default function ImageList({
  images,
  selectedImageId,
  onSelect,
  onDelete,
}: ImageListProps) {
  return (
    <div className="image-list">
      {images.length > 0 ? (
        <div className="image-list__items">
          {images.map((image) => (
            <ImageItem
              key={image.id}
              image={image}
              isSelected={selectedImageId === image.id}
              onSelect={onSelect}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <div className="image-list__empty">
          <Images size={22} />
          <span>Aucune image importée</span>
        </div>
      )}
    </div>
  );
}
