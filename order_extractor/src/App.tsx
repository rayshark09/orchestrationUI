import { Spinner } from './components/ui/Spinner/Spinner';


function App({ isExtracting }: { isExtracting: boolean }) {
  if (!isExtracting) return null;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#17603f' }}>
      <Spinner size="sm" label="Extraction de la commande en cours" />
      <span>Analyse de la conversation…</span>
    </div>
  );
}

export default App;