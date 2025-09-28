// Importa el tipo Routes para definir las rutas de la aplicación
import { Routes } from '@angular/router';

// Importa los componentes que se usarán en las rutas
import { ProductoLista } from './producto-lista/producto-lista';
import { AgregarProducto } from './agregar-producto/agregar-producto';
import { EditarProducto } from './editar-producto/editar-producto';

// Define y exporta el arreglo de rutas
export const routes: Routes = [
  
  // Ruta para mostrar la lista de productos
  { path: 'productos', component: ProductoLista },

  // Ruta raíz que redirige automáticamente a 'productos'
  { path: '', redirectTo: 'productos', pathMatch: 'full' },

  // Ruta para agregar un nuevo producto
  { path: 'agregar-producto', component: AgregarProducto },

  // Ruta para editar un producto específico por su ID
  { path: 'editar-producto/:id', component: EditarProducto },
];
