
import { useEffect, useState, type SubmitEvent } from "react";
import { X } from "lucide-react";

import { validateFileName } from "../../features/files/filesUtils";

interface CreateFileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (name: string) => void;
}

/**
 * Popup permettant de saisir le nom d'un nouveau fichier.
 */
export default function CreateFileModal({
  isOpen,
  onClose,
  onSubmit,
}: CreateFileModalProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);

  /**
   * Réinitialise le formulaire à chaque ouverture du popup.
   */
  useEffect(() => {
    if (isOpen) {
      setName("");
      setError(null);
    }
  }, [isOpen]);

  /**
   * Valide le formulaire et transmet le nom au parent.
   */
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationError = validateFileName(name);

    if (validationError) {
      setError(validationError);
      return;
    }

    onSubmit(name.trim());
  };

  /**
   * Ferme le popup lorsque l'utilisateur appuie sur Échap.
   */
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="create-file-modal__overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="create-file-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-file-modal-title"
      >
        <div className="create-file-modal__header">
          <div className="create-file-modal__heading">
            <h2 id="create-file-modal-title">
              Créer un nouveau fichier
            </h2>

            <p>
              Donnez un nom à votre nouveau fichier pour commencer.
            </p>
          </div>

          <button
            type="button"
            className="create-file-modal__close"
            onClick={onClose}
            aria-label="Fermer"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="create-file-modal__body">
            <label
              htmlFor="create-file-name"
              className="create-file-modal__label"
            >
              Nom du fichier
            </label>

            <input
              id="create-file-name"
              type="text"
              className={`create-file-modal__input ${
                error ? "create-file-modal__input--error" : ""
              }`}
              placeholder="Ex. : Registre des clients"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setError(null);
              }}
              autoFocus
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "create-file-error" : undefined}
            />

            {error && (
              <p
                id="create-file-error"
                className="create-file-modal__error"
              >
                {error}
              </p>
            )}
          </div>

          <div className="create-file-modal__footer">
            <button
              type="button"
              className="create-file-modal__cancel"
              onClick={onClose}
            >
              Annuler
            </button>

            <button
              type="submit"
              className="create-file-modal__submit"
            >
              Créer le fichier
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
