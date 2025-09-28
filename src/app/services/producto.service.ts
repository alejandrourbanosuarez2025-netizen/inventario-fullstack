// Importamos HttpClient para hacer peticiones HTTP a nuestro backend (Spring Boot).
import { HttpClient } from '@angular/common/http';
// Decorador para marcar esta clase como un servicio inyectable
import { Injectable } from '@angular/core';
// Observable para manejar respuestas asincrónicas
import { Observable } from 'rxjs';
// Modelo Producto que define la estructura de los datos
import { Producto } from '../models/producto.model';

// Este servicio puede inyectarse en toda la aplicación
@Injectable({
  providedIn: 'root' // Angular lo provee automáticamente sin necesidad de declararlo en un módulo
})
export class ProductoServicio {

  // URL base del backend Spring Boot
  // Asegúrate de que coincida con el endpoint real de tu API
  private urlBase = 'http://localhost:8080/inventario-app';

  // Inyectamos HttpClient para realizar peticiones HTTP
  constructor(private clienteHttp: HttpClient) {}

  /**
   * Obtiene la lista completa de productos desde el backend.
   * Retorna un Observable que emite un array de objetos Producto.
   */
  obtenerProductoLista(): Observable<Producto[]> {
    return this.clienteHttp.get<Producto[]>(this.urlBase);
  }

  /**
   * Envía un nuevo producto al backend para ser guardado.
   * Retorna un Observable con la respuesta del servidor.
   */
  agregarProductos(producto: Producto): Observable<Object> {
    return this.clienteHttp.post(this.urlBase, producto);
  }

  /**
   * Obtiene un producto específico por su ID.
   * Retorna un Observable que emite un objeto Producto.
   */
  obtenerProductoPorId(id: number): Observable<Producto> {
    return this.clienteHttp.get<Producto>(`${this.urlBase}/${id}`);
  }

  /**
   * Actualiza un producto existente en el backend.
   * Retorna un Observable con la respuesta del servidor.
   */
  editarProducto(id: number, producto: Producto): Observable<Object> {
    return this.clienteHttp.put(`${this.urlBase}/${id}`, producto);
  }

  /**
   * Elimina un producto por su ID.
   * Retorna un Observable con la respuesta del servidor.
   */
  eliminarProducto(id: number): Observable<Object> {
    return this.clienteHttp.delete(`${this.urlBase}/${id}`);
  }
}
