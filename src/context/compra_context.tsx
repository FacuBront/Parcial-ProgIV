import React, { createContext, useContext, useState, useEffect } from 'react';
import { Producto } from '../modelo/Producto';
import rawProducts from '../../productos_super.json';

interface CompraContextType {
  productosDisponibles: Producto[];
  productosSeleccionados: Producto[];
  presupuestoInicial: number;
  montoGastado: number;
  montoDisponible: number;
  currentView: 'productos' | 'final';
  agregarProducto: (codigo: string) => string | null;
  quitarProducto: (producto: Producto) => void;
  puedeGenerarCompra: () => string | null;
  finalizarCompra: () => string | null;
  aceptarCompra: () => void;
}

const CompraContext = createContext<CompraContextType | undefined>(undefined);

export const CompraProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [productosDisponibles] = useState<Producto[]>(() => {
    const localData = localStorage.getItem('COMPRA_PRODUCTOS_DISPONIBLES');
    if (localData) {
      try {
        const parsed = JSON.parse(localData);
        return parsed.map((p: any) => new Producto(p.codigoProducto, p.denominacion, p.categoria, p.codigoCategoria, p.precioVenta, p.cantidad));
      } catch (e) {
        
      }
    }
    const initial = rawProducts.map((p: any) => new Producto(p.codigoProducto, p.denominacion, p.categoria, p.codigoCategoria, p.precioVenta, 0));
    localStorage.setItem('COMPRA_PRODUCTOS_DISPONIBLES', JSON.stringify(initial));
    return initial;
  });

  const [productosSeleccionados, setProductosSeleccionados] = useState<Producto[]>(() => {
    const localData = localStorage.getItem('COMPRA_PRODUCTOS_SELECCIONADOS');
    if (localData) {
      try {
        const parsed = JSON.parse(localData);
        return parsed.map((p: any) => new Producto(p.codigoProducto, p.denominacion, p.categoria, p.codigoCategoria, p.precioVenta, p.cantidad));
      } catch (e) {
        
      }
    }
    return [];
  });

  
  const [currentView, setCurrentView] = useState<'productos' | 'final'>(() => {
    const localView = localStorage.getItem('COMPRA_CURRENT_VIEW');
    return (localView === 'final') ? 'final' : 'productos';
  });

  useEffect(() => {
    localStorage.setItem('COMPRA_PRODUCTOS_DISPONIBLES', JSON.stringify(productosDisponibles));
  }, [productosDisponibles]);

  useEffect(() => {
    localStorage.setItem('COMPRA_PRODUCTOS_SELECCIONADOS', JSON.stringify(productosSeleccionados));
  }, [productosSeleccionados]);

  useEffect(() => {
    localStorage.setItem('COMPRA_CURRENT_VIEW', currentView);
  }, [currentView]);

  const presupuestoInicial = 250000;

  const montoGastado = productosSeleccionados.reduce(
    (total, producto) => total + (producto.precioVenta * producto.cantidad),
    0
  );

  const cantidadTotal = productosSeleccionados.reduce(
    (total, producto) => total + producto.cantidad,
    0
  );

  const montoDisponible = presupuestoInicial - montoGastado;

  function agregarProducto(codigo: string): string | null {
    const producto = productosDisponibles.find(
      (p) => p.codigoProducto === codigo
    );
    if (!producto) {
      return 'El código ingresado no es válido, intente nuevamente';
    }
    if (producto.precioVenta > montoDisponible) {
      return 'La compra no cubre las necesidades básicas o excede el presupuesto disponible.';
    }

    setProductosSeleccionados((prev) => {
      const existente = prev.find(
        (p) => p.codigoProducto === producto.codigoProducto
      );
      if (existente) {
        return prev.map((p) =>
          p.codigoProducto === producto.codigoProducto
            ? { ...p, cantidad: p.cantidad + 1 }
            : p
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
    return null;
  }

  function quitarProducto(producto: Producto) {
    setProductosSeleccionados((prev) => {
      const existente = prev.find(
        (p) => p.codigoProducto === producto.codigoProducto
      );
      if (!existente) return prev;
      if (existente.cantidad === 1) {
        return prev.filter(
          (p) => p.codigoProducto !== producto.codigoProducto
        );
      }
      return prev.map((p) =>
        p.codigoProducto === producto.codigoProducto
          ? { ...p, cantidad: p.cantidad - 1 }
          : p
      );
    });
  }

  function puedeGenerarCompra(): string | null {
    if (cantidadTotal < 15) {
      return 'La compra no cubre las necesidades básicas o excede el presupuesto disponible.';
    }

    const categoriesInCatalog = Array.from(new Set(productosDisponibles.map((p) => p.categoria)));
    const categoriesSelected = new Set(productosSeleccionados.map((p) => p.categoria));
    const hasAllCategories = categoriesInCatalog.every((cat) => categoriesSelected.has(cat));

    if (!hasAllCategories) {
      return 'La compra no cubre las necesidades básicas o excede el presupuesto disponible.';
    }

    if (montoDisponible < 0) {
      return 'La compra no cubre las necesidades básicas o excede el presupuesto disponible.';
    }

    return null;
  }

  function finalizarCompra(): string | null {
    const error = puedeGenerarCompra();
    if (error) {
      return error;
    }
    setCurrentView('final');
    return null;
  }

  function aceptarCompra() {
    setProductosSeleccionados([]);
    setCurrentView('productos');
  }

  return (
    <CompraContext.Provider
      value={{
        productosDisponibles,
        productosSeleccionados,
        presupuestoInicial,
        montoGastado,
        montoDisponible,
        currentView,
        agregarProducto,
        quitarProducto,
        puedeGenerarCompra,
        finalizarCompra,
        aceptarCompra,
      }}
    >
      {children}
    </CompraContext.Provider>
  );
};

export const useCompra = () => {
  const context = useContext(CompraContext);
  if (!context) {
    throw new Error('useCompra debe usarse dentro de un CompraProvider');
  }
  return context;
};
