
import { useMemo } from "react";
import { Image, Rows3 } from "lucide-react";

import { useAppSelector } from "../../app/hooks";

import {
  selectSelectedFile,
  selectSelectedFileImages,
  selectSelectedFileSchema,
  selectSelectedImageId,
  selectSelectedFileRowCount,
} from "../../features/files/filesSelectors";

import ExtractionTable from "./ExtractionTable";
import { buildTableRows } from "../../features/table/utils";


function DataTable() {
  // Données du fichier sélectionné
  const selectedFile = useAppSelector(selectSelectedFile);
  const images = useAppSelector(selectSelectedFileImages);
  const schema = useAppSelector(selectSelectedFileSchema);

  // Image actuellement sélectionnée
  const selectedImageId = useAppSelector(selectSelectedImageId);

  // Nombre total de lignes extraites
  const rowCount = useAppSelector(selectSelectedFileRowCount);

  // Colonnes du tableau
  const columns = useMemo(
    () => Object.keys(schema ?? {}),
    [schema]
  );

  // Toutes les lignes, avec leur image d'origine
  const rows = useMemo(
    () => buildTableRows(images),
    [images]
  );

  // Lignes appartenant uniquement à l'image active
  const activeRows = useMemo(
    () =>
      rows.filter((row) => row.imageId === selectedImageId),
    [rows, selectedImageId]
  );

  // Image actuellement sélectionnée
  const activeImage = images.find(
    (image) => image.id === selectedImageId
  );

  // Aucun fichier sélectionné
  if (!selectedFile) {
    return (
      <div className="data-table data-table__placeholder">
        <p>Sélectionne un fichier pour afficher ses données.</p>
      </div>
    );
  }

  // Aucun schéma défini
  if (columns.length === 0) {
    return (
      <div className="data-table data-table__placeholder">
        <p>Définis d'abord les colonnes à extraire.</p>
      </div>
    );
  }

  return (
    <section className="data-table">
      {/* En-tête principal */}
      <header className="data-table__header">
        <h2>Rendu de l'extraction</h2>

        <span className="data-table__count">
          {rowCount} {rowCount > 1 ? "lignes" : "ligne"} extraite
          {rowCount > 1 ? "s" : ""}
        </span>
      </header>

      {/* Zone de défilement */}
      <div className="data-table__content">

        {/* Tableau global */}
        <section className="data-table__section">
          <div className="data-table__section-heading">
            <Rows3 size={16} />

            <h3>Toutes les extractions</h3>
          </div>

          <ExtractionTable
            columns={columns}
            rows={rows}
            selectedImageId={selectedImageId}
            highlightActiveImage
          />
        </section>

        {/* Tableau de l'image active */}
        <section className="data-table__section data-table__active">
          <div className="data-table__section-heading">
            <Image size={16} />

            <h3>
              {activeImage
                ? `Extraction de ${activeImage.name}`
                : "Extraction de l'image sélectionnée"}
            </h3>

            <span className="data-table__section-count">
              {activeRows.length}
            </span>
          </div>

          <ExtractionTable
            columns={columns}
            rows={activeRows}
          />
        </section>

      </div>
    </section>
  );
}

export default DataTable;
