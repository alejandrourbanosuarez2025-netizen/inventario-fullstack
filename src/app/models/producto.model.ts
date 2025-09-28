// Representa la entidad Producto, igual que en el backend.
export class Producto {
  idProducto!: number;    // ID autogenerado en la base de datos
  descripcion!: string;   // Nombre o descripción del producto
  precio!: number;        // Precio unitario
  existencia!: number;    // Cantidad en inventario
}
