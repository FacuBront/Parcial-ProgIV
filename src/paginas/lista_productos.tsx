import React, { useState } from 'react';
import { useCompra } from '../context/compra_context';

export const ListaProductos: React.FC = () => {
  const {
    productosDisponibles,
    productosSeleccionados,
    montoDisponible,
    montoGastado,
    agregarProducto,
    quitarProducto,
    finalizarCompra,
  } = useCompra();

  const [codigoInput, setCodigoInput] = useState('');
  const [errorAgregar, setErrorAgregar] = useState<string | null>(null);
  const [errorFinalizar, setErrorFinalizar] = useState<string | null>(null);

  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('');

  const categoriasDisponibles = Array.from(
    new Set(productosDisponibles.map((p) => p.categoria))
  );

  const productosFiltrados = productosDisponibles.filter((p) => {
    const coincideTexto =
      p.denominacion.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.codigoProducto.toLowerCase().includes(busqueda.toLowerCase());
    const coincideCategoria = !categoria || p.categoria === categoria;
    return coincideTexto && coincideCategoria;
  });

  const handleBuscarYComprar = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorAgregar(null);
    setErrorFinalizar(null);

    if (!codigoInput.trim()) {
      setErrorAgregar('Por favor, ingrese un código.');
      return;
    }

    const error = agregarProducto(codigoInput.trim());
    if (error) {
      setErrorAgregar(error);
    } else {
      setCodigoInput('');
    }
  };

  const handleFinalizarCompra = () => {
    setErrorFinalizar(null);
    setErrorAgregar(null);
    const error = finalizarCompra();
    if (error) {
      setErrorFinalizar(error);
    }
  };

  return (
    <div className="lista-productos-container">
      <div className="layout-grid">
        {/* Columna Izquierda: Productos disponibles */}
        <div className="columna columna-izquierda">
          <div className="card">
            <h2>PRODUCTOS DISPONIBLES</h2>
            <div className="presupuesto-badge">
              Presupuesto Disponible: <strong className="monto-resaltado">${montoDisponible.toLocaleString('es-AR')}</strong>
            </div>

            <form onSubmit={handleBuscarYComprar} className="form-buscar">
              <div className="form-group">
                <label htmlFor="codigo-input">Ingresar Código Producto (Ej: P001)</label>
                <div className="input-with-button">
                  <input
                    id="codigo-input"
                    type="text"
                    value={codigoInput}
                    onChange={(e) => setCodigoInput(e.target.value)}
                    placeholder="Ej: P001"
                  />
                  <button type="submit" className="btn btn-primary">
                    Buscar y Comprar
                  </button>
                </div>
                {errorAgregar && <div className="error-message">{errorAgregar}</div>}
              </div>
            </form>

            <div className="filtros-seccion">
              <h3>Filtrar Catálogo</h3>
              <div className="filtros-inputs">
                <input
                  type="text"
                  placeholder="Buscar por nombre o código..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  className="filtro-buscar"
                />
                <select
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  className="filtro-categoria"
                >
                  <option value="">Todas las categorías</option>
                  {categoriasDisponibles.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="tabla-wrapper">
              <table className="tabla">
                <thead>
                  <tr>
                    <th>Código Producto</th>
                    <th>Denominación</th>
                    <th>Categoría</th>
                    <th>Precio Venta</th>
                  </tr>
                </thead>
                <tbody>
                  {productosFiltrados.map((prod) => (
                    <tr key={prod.codigoProducto}>
                      <td className="codigo">{prod.codigoProducto}</td>
                      <td>{prod.denominacion}</td>
                      <td>{prod.categoria}</td>
                      <td>${prod.precioVenta.toLocaleString('es-AR')}</td>
                    </tr>
                  ))}
                  {productosFiltrados.length === 0 && (
                    <tr>
                      <td colSpan={4} className="sin-resultados">
                        No se encontraron productos.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Carrito de compras */}
        <div className="columna columna-derecha">
          <div className="card">
            <h2>CARRITO DE COMPRAS</h2>
            <div className="total-badge">
              Total de la compra: <strong className="monto-resaltado">${montoGastado.toLocaleString('es-AR')}</strong>
            </div>

            <div className="tabla-wrapper">
              <table className="tabla">
                <thead>
                  <tr>
                    <th>Código Producto</th>
                    <th>Denominación</th>
                    <th>Categoría</th>
                    <th>Precio Venta</th>
                    <th>Cantidad</th>
                    <th>Subtotal</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {productosSeleccionados.map((item) => (
                    <tr key={item.codigoProducto}>
                      <td className="codigo">{item.codigoProducto}</td>
                      <td>{item.denominacion}</td>
                      <td>{item.categoria}</td>
                      <td>${item.precioVenta.toLocaleString('es-AR')}</td>
                      <td className="centrado">{item.cantidad}</td>
                      <td>${(item.precioVenta * item.cantidad).toLocaleString('es-AR')}</td>
                      <td className="centrado">
                        <button
                          type="button"
                          className="btn-accion btn-remove"
                          onClick={() => quitarProducto(item)}
                          title="Quitar uno"
                        >
                          -
                        </button>
                      </td>
                    </tr>
                  ))}
                  {productosSeleccionados.length === 0 && (
                    <tr>
                      <td colSpan={7} className="sin-resultados">
                        El carrito está vacío. Agregue productos ingresando su código a la izquierda.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="checkout-seccion">
              {errorFinalizar && <div className="error-message checkout-error">{errorFinalizar}</div>}
              <button
                type="button"
                className="btn btn-success btn-block"
                onClick={handleFinalizarCompra}
                disabled={productosSeleccionados.length === 0}
              >
                Finalizar Compra
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
