// Importación de decoradores y funciones necesarias desde Angular
import { Component, inject, OnInit } from '@angular/core';
// Importación de directivas comunes como *ngIf y *ngFor
import { CommonModule } from '@angular/common';
// Importación del enrutador para navegación entre vistas
import { Router } from '@angular/router';

// Importación del modelo Producto
import { Producto } from '../models/producto.model';
// Importación del servicio que gestiona los productos
import { ProductoServicio } from '../services/producto.service';

// Decorador que define el componente
@Component({
  selector: 'app-producto-lista', // Nombre del selector usado en HTML
  standalone: true,               // Componente independiente (sin módulo asociado)
  imports: [CommonModule],        // Importa directivas comunes como *ngIf y *ngFor
  templateUrl: './producto-lista.html', // Ruta del archivo de plantilla HTML
})
export class ProductoLista implements OnInit {

  // Arreglo de productos inicializado vacío para evitar errores por undefined
  productos: Producto[] = [];

  // Inyección del servicio de productos
  private productoServicio = inject(ProductoServicio);
  // Inyección del enrutador para redireccionar
  private enrutador = inject(Router);

  // Método que se ejecuta al inicializar el componente
  ngOnInit(): void {
    this.obtenerProductos(); // Carga la lista de productos desde el backend
  }

  // Método privado para obtener la lista de productos desde el servicio
  private obtenerProductos(): void {
    this.productoServicio.obtenerProductoLista().subscribe({
      next: (datos) => {
        console.log('📦 Datos recibidos del backend:', datos); // Log de datos recibidos
        this.productos = datos; // Asigna los datos al arreglo de productos
      },
      error: (error) => {
        console.error('❌ Error al obtener los productos:', error); // Log de error
      }
    });
  }

  // Método para redirigir al formulario de edición de un producto
  editarProducto(id: number): void {
    this.enrutador.navigate(['editar-producto', id]);
  }

  // Método para eliminar un producto por su ID
  eliminarProducto(id: number) {
    this.productoServicio.eliminarProducto(id).subscribe({
      next: () => this.obtenerProductos(), // Recarga la lista tras eliminar
      error: (error) => console.log('Error al eliminar el producto: ', error) // Log de error
    });
  }
}
