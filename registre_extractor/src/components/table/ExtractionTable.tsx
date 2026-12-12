
import type { TableRow } from "../../features/table/utils";
import {
  formatCellValue,
  isMissingValue,
} from "../../features/table/utils";

interface ExtractionTableProps {
  columns: string[];
  rows: TableRow[];
  selectedImageId?: string | null;
  highlightActiveImage?: boolean;
}

function ExtractionTable({
  columns,
  rows,
  selectedImageId,
  highlightActiveImage = false,
}: ExtractionTableProps) {
  if (columns.length === 0) {
    return (
      <div className="data-table__empty">
        Aucune colonne à afficher.
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <div className="data-table__empty">
        Aucune donnée extraite pour le moment.
      </div>
    );
  }

  return (
    <div className="data-table__table-wrapper">
      <table className="data-table__table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, rowIndex) => {
            const isActive =
              highlightActiveImage &&
              selectedImageId === row.imageId;

            return (
              <tr
                key={`${row.imageId}-${rowIndex}`}
                className={
                  isActive
                    ? "data-table__row--active"
                    : undefined
                }
              >
                {columns.map((column) => {
                  const value = row.data[column];
                  const isMissing = isMissingValue(value);

                  return (
                    <td
                      key={column}
                      className={
                        isMissing
                          ? "data-table__cell--missing"
                          : undefined
                      }
                    >
                      {isMissing
                        ? "Non renseigné"
                        : formatCellValue(value)}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ExtractionTable;
