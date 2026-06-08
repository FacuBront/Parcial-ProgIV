export class Producto {
  codigoProducto: string;
  denominacion: string;
  categoria: string;
  codigoCategoria: string;
  precioVenta: number;
  cantidad: number;

  constructor(
    codigoProducto: string,
    denominacion: string,
    categoria: string,
    codigoCategoria: string,
    precioVenta: number,
    cantidad: number = 0
  ) {
    this.codigoProducto = codigoProducto;
    this.denominacion = denominacion;
    this.categoria = categoria;
    this.codigoCategoria = codigoCategoria;
    this.precioVenta = precioVenta;
    this.cantidad = cantidad;
  }
}
