
import { Group, Panel, Separator } from "react-resizable-panels";
import ExtractionComposer from "../extraction/ExractionComposer";
import DataTable from "../table/DataTable";

function MainContent() {
  return (
    <main className="main-content"> 
        <Group orientation="vertical">
            <Panel
            id="datatable"
            defaultSize="70"
            minSize="60"
            maxSize="85"
            >
                <DataTable></DataTable>
            </Panel>
            
            <Separator className="main-content__separator main-content__separator--vertical" />
        
            <Panel
            id="import"
            defaultSize="30"
            minSize="15"
            maxSize="40"
            >
                <ExtractionComposer></ExtractionComposer>
            </Panel>
        </Group>
    </main>
  );
}

export default MainContent;
