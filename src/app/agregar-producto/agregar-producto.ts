// Importación de decoradores y funciones necesarias desde Angular
import { Component, inject } from '@angular/core';
// Importación del módulo de formularios para usar ngModel
import { FormsModule } from '@angular/forms';
// Importación del modelo de datos Producto
import { Producto } from '../models/producto.model';
// Importación del servicio que gestiona los productos
import { ProductoServicio } from '../services/producto.service';
// Importación del enrutador para navegación entre vistas
import { Router } from '@angular/router';

// Decorador que define el componente
@Component({
  selector: 'app-agregar-producto', // Nombre del selector usado en HTML
  imports: [FormsModule],           // Importa FormsModule para habilitar ngModel
  templateUrl: './agregar-producto.html', // Ruta del archivo de plantilla HTML
})
export class AgregarProducto {
  // Instancia del modelo Producto que se vincula al formulario
  producto: Producto = new Producto();

  // Inyección del servicio de productos
  private productoServicio = inject(ProductoServicio);
  // Inyección del enrutador para redireccionar
  private enrutador = inject(Router);

  // Método que se ejecuta al enviar el formulario
  onSubmit(){
    // Llama al servicio para agregar el producto y maneja la respuesta
    this.productoServicio.agregarProductos(this.producto).subscribe({
      next: (datos) => this.irListaProductos(), // Si es exitoso, redirige a la lista
      error: (error) => console.error("Error al insertar productos: ", error) // Muestra error en consola
    });
  }

  // Método para redirigir a la lista de productos
  irListaProductos(){
    this.enrutador.navigate(['/productos']);
  }
}
