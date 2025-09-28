📦 Inventario CRUD Full Stack
🧾 Descripción
Este proyecto es una aplicación Full Stack para la gestión de inventarios de productos. Permite realizar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) sobre una base de datos de productos, con una interfaz moderna y un backend robusto.

🧰 Tecnologías utilizadas
Frontend
Angular: Framework para construir la interfaz de usuario SPA.

TypeScript: Lenguaje tipado para desarrollo web moderno.

Backend
Spring Boot: Framework para construir la API REST.

MySQL: Base de datos relacional para almacenar los productos.

JPA/Hibernate: ORM para la persistencia de datos.

🚀 Funcionalidades
🔍 Listar productos disponibles

➕ Agregar nuevos productos

✏️ Editar información de productos existentes

🗑️ Eliminar productos

🛠️ Instalación y ejecución
Backend (Spring Boot)
bash
# Clona el repositorio
git clone https://github.com/tu-usuario/backend-inventario.git
cd backend-inventario

# Configura tu conexión a MySQL en application.properties

# Ejecuta la aplicación
./mvnw spring-boot:run
Frontend (Angular)
bash
# Clona el repositorio
git clone https://github.com/tu-usuario/frontend-inventario.git
cd frontend-inventario

# Instala dependencias
npm install

# Ejecuta la aplicación
ng serve
🌐 API REST Endpoints (Ejemplos)
GET /api/productos → Listar todos los productos

POST /api/productos → Crear un nuevo producto

PUT /api/productos/{id} → Actualizar producto

DELETE /api/productos/{id} → Eliminar producto

📸 Capturas de pantalla
![alt text](image-1.png)   
![alt text](image-2.png)

📄 Licencia
Este proyecto está bajo la licencia MIT.

🤝 Contribuciones
Las contribuciones son bienvenidas. Puedes abrir un issue o enviar un pull request.