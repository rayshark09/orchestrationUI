
import { Group, Panel, Separator } from "react-resizable-panels";
import Sidebar from "../sidebar/Sidebar";
import MainContent from "./MainContent";

function AppLayout() {
  return (
    <main className="app-layout">
      <Group orientation="horizontal">
        <Panel
          id="sidebar"
          defaultSize="260px"
          minSize="220px"
          maxSize="300px"
        >
          <Sidebar />
        </Panel>

        <Separator className="app-layout__separator app-layout__separator--horizontal" />

        <Panel
          id="main-content"
          defaultSize="1fr"
          minSize="400px"
        >  
            <MainContent></MainContent>
        </Panel>
      </Group>
    </main>
  );
}

export default AppLayout;
