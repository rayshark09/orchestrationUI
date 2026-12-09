
import { Group, Panel, Separator } from "react-resizable-panels";
import Sidebar from "../sidebar/Sidebar";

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
            <Group orientation="vertical">
              <Panel
                id="datatable"
                defaultSize="70"
                minSize="60"
                maxSize="90"
              >
                  <section className="app-layout__main">
                      {/* La zone de travail sera intégrée ici */}
                      <div className="app-layout__placeholder">
                      Zone de travail
                      </div>
                  </section>
              </Panel>
              
                <Separator className="app-layout__separator app-layout__separator--vertical" />
            
              <Panel
                id="import"
                defaultSize="30"
                minSize="10"
                maxSize="40"
              >
                  <section className="app-layout__main">
                      {/* La zone de travail sera intégrée ici */}
                      <div className="app-layout__placeholder">
                      Zone de travail
                      </div>
                  </section>
              </Panel>
            </Group>
        </Panel>
      </Group>
    </main>
  );
}

export default AppLayout;
