
import FileList from "./FileList";

function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Barre latérale">
      <div className="sidebar__header">
        <div className="sidebar__brand">
          <div className="sidebar__logo">D</div>

          <div className="sidebar__brand-info">
            <h1>Data Extractor</h1>
            <span>Extraction de données</span>
          </div>
        </div>
      </div>

      <div className="sidebar__content">
        <FileList />
      </div>

      <div className="sidebar__footer">
        <span>Version démo</span>
      </div>
    </aside>
  );
}

export default Sidebar;
