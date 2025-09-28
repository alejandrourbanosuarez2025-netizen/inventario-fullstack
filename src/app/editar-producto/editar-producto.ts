// Importación de decoradores y funciones necesarias desde Angular
import { Component, inject, OnInit } from '@angular/core';
// Importación del modelo Producto
import { Producto } from '../models/producto.model';
// Importación de herramientas de enrutamiento
import { ActivatedRoute, Router } from '@angular/router';
// Importación del servicio que gestiona los productos
import { ProductoServicio } from '../services/producto.service';
// Importación del módulo de formularios para usar ngModel
import { FormsModule } from '@angular/forms';

// Decorador que define el componente
@Component({
  selector: 'app-editar-producto', // Nombre del selector usado en HTML
  imports: [FormsModule],          // Importa FormsModule para habilitar ngModel
  templateUrl: './editar-producto.html', // Ruta del archivo de plantilla HTML
})
export class EditarProducto implements OnInit {
  // Propiedad para almacenar el ID del producto a editar
  id!: number;

  // Instancia del modelo Producto que se vincula al formulario
  producto: Producto = new Producto();

  // Inyección de dependencias usando la nueva API de Angular
  private ruta = inject(ActivatedRoute);       // Para obtener parámetros de la URL
  private productoServicio = inject(ProductoServicio); // Servicio para interactuar con la API
  private enrutador = inject(Router);          // Para redirigir a otras rutas

  // Método que se ejecuta al inicializar el componente
  ngOnInit() {
    // Obtiene el ID del producto desde la URL
    this.id = this.ruta.snapshot.params['id'];

    // Llama al servicio para obtener los datos del producto por su ID
    this.productoServicio.obtenerProductoPorId(this.id).subscribe({
      next: (datos) => this.producto = datos, // Asigna los datos al modelo
      error: (error) => console.log('Error al obtener producto por id: ', error) // Manejo de errores
    });
  }

  // Método que se ejecuta al enviar el formulario
  onSubmit() {
    this.guardarProducto(); // Llama al método para guardar los cambios
  }

  // Método que actualiza el producto en la base de datos
  guardarProducto() {
    this.productoServicio.editarProducto(this.id, this.producto).subscribe({
      next: (datos) => this.irListaProductos(), // Redirige a la lista si es exitoso
      error: (error) => console.log('Error al guardar Producto Existente: ', error) // Manejo de errores
    });
  }

  // Método para redirigir a la lista de productos
  irListaProductos() {
    this.enrutador.navigate(['/productos']);
  }
}
