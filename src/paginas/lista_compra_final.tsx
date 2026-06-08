import React from 'react';
import { useCompra } from '../context/compra_context';

export const ListaCompraFinal: React.FC = () => {
  const {
    productosSeleccionados,
    montoGastado,
    montoDisponible,
    aceptarCompra,
  } = useCompra();

  const cantidadTotal = productosSeleccionados.reduce((total, p) => total + p.cantidad, 0);

  return (
    <div className="lista-compra-final-container">
      <div className="card checkout-success-card">
        <div className="success-header">
          <div className="checkmark-icon">
            <svg viewBox="0 0 24 24" className="svg-checkmark">
              <path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
            </svg>
          </div>
          <div className="success-text">
            <h2>La compra cumple los requisitos y cubre las necesidades básicas.</h2>
            <div className="resumen-valores">
              <p>Total Invertido: <strong>${montoGastado.toLocaleString('es-AR')}</strong></p>
              <p>Monto Restante: <strong>${montoDisponible.toLocaleString('es-AR')}</strong></p>
            </div>
          </div>
        </div>

        <div className="detalles-compra">
          <h3>PRODUCTOS COMPRADOS (Total: {cantidadTotal} Artículos)</h3>
          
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="total-comprado-summary">
            <strong>{cantidadTotal} Artículos Comprados</strong>
            <span className="separador">|</span>
            <strong>Total: ${montoGastado.toLocaleString('es-AR')}</strong>
          </div>
        </div>

        <div className="success-footer">
          <button
            type="button"
            className="btn btn-primary btn-large btn-block"
            onClick={aceptarCompra}
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
};
