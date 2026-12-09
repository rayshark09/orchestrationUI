
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { createFile } from "../../features/files/filesUtils";
import CreateFileModal from "./CreateFileModal";
import { Plus } from "lucide-react";
import { MAX_FILES } from "../../features/files/filesConstants";

import {
  removeFile,
  selectFile,
  removeImage,
  selectImage,
  addFile,
} from "../../features/files/filesSlices";

import { selectAllFiles, selectSelectedFileId, 
    selectSelectedImageId } from "../../features/files/filesSelectors";

import FileItem from "./FileItem";

/**
 * Affiche les fichiers et coordonne leurs interactions.
 */
export default function FileList() {

    const dispatch = useAppDispatch();

    // Données provenant du store Redux
    const files = useAppSelector(selectAllFiles);
    const selectedFileId = useAppSelector(selectSelectedFileId);
    const selectedImageId = useAppSelector(selectSelectedImageId);

    // gestion du modal de cration
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const canCreateFile = files.length < MAX_FILES;

    // États locaux de l'interface
    const [expandedFileId, setExpandedFileId] = useState<string | null>(null);

    /**
     * Sélectionne un fichier dans Redux.
     */
    const handleSelectFile = (fileId: string) => {
        dispatch(selectFile({fileId:fileId, selectedImageId:selectedImageId}));
        if (fileId !== expandedFileId){
            setExpandedFileId(fileId)
        }
    };

    /**
     * Déplie ou replie un fichier.
     */
    const handleToggleFile = (fileId: string) => {
        setExpandedFileId((currentId) =>
            currentId === fileId ? null: fileId 
        );
    };

    /**
     * Supprime un fichier.
     */
    const handleDeleteFile = (fileId: string) => {
        dispatch(removeFile({fileId:fileId, selectedImageId:selectedImageId}));

        setExpandedFileId((currentId) =>
            currentId === fileId ? null: currentId 
        );
    };

    /**
     * Sélectionne une image pour la prévisualisation.
     */
    const handleSelectImage = (fileId: string, imageId: string) => {
      dispatch(selectImage({fileId:fileId, imageId:imageId}));
    };

    /**
     * Supprime une image du fichier auquel elle appartient.
     */
    const handleDeleteImage = (fileId: string, imageId: string) => {
        dispatch(removeImage({ fileId:fileId, imageId:imageId, 
            selectedImageId:selectedImageId
         }));
    };


    /**
     * Ouvre le formulaire uniquement si la limite n'est pas atteinte.
     */
    const handleOpenCreateModal = () => {
        if (!canCreateFile) return;

        setIsCreateModalOpen(true);
    };
    /**
     * Initialise un nouveau fichier dans le store redux
     */
    const handleCreateFile = (name: string) => {
        const newFile = createFile(name);

        dispatch(addFile(newFile));

        setIsCreateModalOpen(false);
    };

    return (
    <div className="file-list">
        <div className="file-list__header">
        <div className="file-list__heading">
            <h3>Mes fichiers</h3>
            <span>
            {files.length} / {MAX_FILES}
            </span>
        </div>

        <button
            type="button"
            className="file-list__create-button"
            onClick={handleOpenCreateModal}
            disabled={!canCreateFile}
            title={
            canCreateFile
                ? "Créer un nouveau fichier"
                : "La limite de fichiers est atteinte"
            }
        >
            <Plus size={16} />
            <span>Nouveau fichier</span>
        </button>
        </div>

        {files.length > 0 ? (
        <div className="file-list__items">
            {files.map((file) => (
            <FileItem
                key={file.id}
                file={file}
                isSelected={selectedFileId === file.id}
                isExpanded={(expandedFileId === file.id && selectedFileId === file.id) }
                selectedImageId={selectedImageId}
                onSelect={handleSelectFile}
                onToggle={handleToggleFile}
                onDelete={handleDeleteFile}
                onSelectImage={(imageId) => 
                    handleSelectImage(file.id, imageId)}
                onDeleteImage={(imageId) =>
                handleDeleteImage(file.id, imageId)
                }
            />
            ))}
        </div>
        ) : (
        <div className="file-list__empty">
            <span>Aucun fichier pour le moment</span>
            <span>Crée un fichier pour commencer.</span>
        </div>
        )}
        <CreateFileModal
            isOpen={isCreateModalOpen}
            onClose={() => setIsCreateModalOpen(false)}
            onSubmit={handleCreateFile}
        />
    </div>
    );

}
