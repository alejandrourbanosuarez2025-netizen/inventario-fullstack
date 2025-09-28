// Importa la configuración base de la aplicación Angular
import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
// Importa el proveedor de rutas para configurar el enrutamiento
import { provideRouter } from '@angular/router';
// Importa el proveedor HTTP para habilitar peticiones HTTP
import { provideHttpClient } from '@angular/common/http';

// Importa las rutas definidas en el archivo de rutas
import { routes } from './app.routes';

// Exporta la configuración principal de la aplicación
export const appConfig: ApplicationConfig = {
  providers: [
    // Habilita el manejo global de errores en el navegador
    provideBrowserGlobalErrorListeners(),

    // Optimiza la detección de cambios en Angular usando event coalescing
    // Esto agrupa múltiples eventos para mejorar el rendimiento
    provideZoneChangeDetection({ eventCoalescing: true }),

    // Proveedor de rutas para la navegación en la aplicación
    provideRouter(routes),

    // Proveedor HTTP para habilitar servicios como HttpClient
    provideHttpClient()
  ]
};
