
import { useState, type SubmitEvent } from "react";
import type { ColumnType, FileSchema } from "../../features/files/filesTypes"
import SchemaField from "./SchemaField";

interface SchemaBuilderProps {
  schema: FileSchema;
  onChange: (schema: FileSchema) => void;
  disabled?: boolean;
}

const columnTypes: ColumnType[] = [
  "string",
  "number",
  "date",
  "heure",
];

function SchemaBuilder({
  schema,
  onChange,
  disabled = false,
}: SchemaBuilderProps) {
  const [columnName, setColumnName] = useState("");
  const [columnType, setColumnType] = useState<ColumnType>("string");

  const handleAddColumn = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const name = columnName.trim().toLocaleLowerCase();

    if (!name) return;

    // Prevent duplicate column names (case-insensitive)
    const exists = Object.keys(schema).some(
      (key) => key.toLowerCase() === name.toLowerCase()
    );

    if (exists) return;

    onChange({
      ...schema,
      [name]: columnType,
    });

    setColumnName("");
  };

  const handleRemoveColumn = (name: string) => {
    if (disabled) return;
    const updatedSchema = { ...schema };

    delete updatedSchema[name];

    onChange(updatedSchema);
  };

  return (
    <section className="schema-builder">
      {!disabled && (
        <form
          className="schema-builder__form"
          onSubmit={handleAddColumn}
        >
          <input
            type="text"
            placeholder="Nom de la colonne"
            value={columnName}
            onChange={(e) => setColumnName(e.target.value)}
          />

          <select
            value={columnType}
            onChange={(e) =>
              setColumnType(e.target.value as ColumnType)
            }
          >
            {columnTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <button type="submit">
            Ajouter
          </button>
        </form>
      )}

      <div className="schema-builder__fields">
        {Object.entries(schema).map(([name, type]) => (
          <SchemaField
            key={name}
            name={name}
            type={type}
            disableTrash={disabled}
            onRemove={() => handleRemoveColumn(name)}
          />
        ))}
      </div>
    </section>
  );
}

export default SchemaBuilder;
