import React from 'react';
import { CompraProvider, useCompra } from './context/compra_context';
import { ListaProductos } from './paginas/lista_productos';
import { ListaCompraFinal } from './paginas/lista_compra_final';
import './App.css';

const AppContent: React.FC = () => {
  const { currentView } = useCompra();

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Planificador de Compras Familiares</h1>
      </header>
      <main className="app-main">
        {currentView === 'productos' ? <ListaProductos /> : <ListaCompraFinal />}
      </main>
    </div>
  );
};

function App() {
  return (
    <CompraProvider>
      <AppContent />
    </CompraProvider>
  );
}

export default App;
