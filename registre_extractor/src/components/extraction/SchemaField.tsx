
import type { ColumnType } from "../../features/files/filesTypes";
import { Trash2 } from "lucide-react";

interface SchemaFieldProps {
  name: string;
  type: ColumnType;
  disableTrash: boolean;
  onRemove: () => void;
}

function SchemaField({ name, type, onRemove, disableTrash }: SchemaFieldProps) {
  return (
    <div className="schema-field">
      <div className="schema-field__info">
        <span className="schema-field__name">{name}</span>
        <span className="schema-field__type">{type}</span>
      </div>
 
      <button
        type="button"
        className="schema-field__remove"
        onClick={onRemove}
        aria-label={`Supprimer la colonne ${name}`}
        title="Supprimer"
        disabled={disableTrash}
      >
        {!disableTrash && <Trash2 size={15}></Trash2>}
      </button>

    </div>
  );
}

export default SchemaField;
