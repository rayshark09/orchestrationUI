
import { useRef } from "react";
import { ImagePlus } from "lucide-react";
import type { FileImage } from "../../features/files/filesTypes";

interface ImageUploaderProps {
  onUpload: (image: FileImage, file: File) => void;
  disabled?: boolean;
}

const ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

function ImageUploader({ onUpload, disabled=false }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // Reset input to allow selecting the same file again
    e.target.value = "";

    // Validate file type
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return;
    }

    // Create preview URL
    const previewUrl = URL.createObjectURL(file);

    const image: FileImage = {
      id: crypto.randomUUID(),
      name: file.name,
      previewUrl,
      status: "idle",
      extractedRows: [],
    };

    onUpload(image, file);
  };

  return (
    <div className="image-uploader">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        hidden
        disabled={disabled}
        />

        <button
        type="button"
        className="image-uploader__button"
        onClick={() => inputRef.current?.click()}
        disabled={disabled}
        >
            <span className="image-uploader__icon"><ImagePlus/></span>
            <span className="image-uploader__label">Importer une image</span>
            <span className="image-uploader__hint">PNG, JPG, WEBP</span>
        </button>
    </div>
  );
}

export default ImageUploader;
