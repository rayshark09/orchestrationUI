import { useState } from "react";
import SchemaBuilder from "./components/extraction/SchemaBuilder";
import type { FileSchema } from "./features/files/filesTypes";
import AppLayout from "./components/Layout/AppLayout"


function App() {
  const [schema, setSchema] = useState<FileSchema>({});

  return (
    <div>
      <SchemaBuilder onChange={setSchema} schema={schema} disabled={false}/>
      <AppLayout></AppLayout>
    </div>
  );
}

export default App;