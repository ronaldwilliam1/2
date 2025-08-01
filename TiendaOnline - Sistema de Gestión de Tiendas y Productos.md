# TiendaOnline - Sistema de Gestión de Tiendas y Productos

Una aplicación web completa similar a QvaShop que permite gestionar tiendas y productos de manera fácil e intuitiva.

## Características Principales

### Frontend (React)
- **Página de inicio**: Carrusel de productos destacados, categorías y tiendas
- **Catálogo de productos**: Grid responsivo con filtros por categoría, tienda y búsqueda
- **Panel de administración**: Gestión completa de tiendas y productos
- **Diseño responsivo**: Compatible con dispositivos móviles y escritorio
- **Interfaz moderna**: Usando Tailwind CSS y componentes shadcn/ui

### Backend (Flask)
- **API REST completa**: Endpoints para gestionar tiendas y productos (CRUD)
- **Base de datos SQLite**: Almacenamiento persistente de datos
- **Subida de archivos**: Soporte para imágenes de productos y logos de tiendas
- **CORS configurado**: Comunicación segura entre frontend y backend
- **Datos de ejemplo**: Sistema incluye datos de prueba

## Estructura del Proyecto

```
├── tienda_online_backend/          # Backend Flask
│   ├── src/
│   │   ├── models/                 # Modelos de base de datos
│   │   │   ├── user.py
│   │   │   ├── tienda.py
│   │   │   └── producto.py
│   │   ├── routes/                 # Rutas de la API
│   │   │   ├── user.py
│   │   │   ├── tienda.py
│   │   │   ├── producto.py
│   │   │   └── datos_ejemplo.py
│   │   ├── static/                 # Archivos estáticos (frontend construido)
│   │   ├── database/               # Base de datos SQLite
│   │   └── main.py                 # Punto de entrada
│   ├── venv/                       # Entorno virtual Python
│   └── requirements.txt            # Dependencias Python
│
└── tienda_online_frontend/         # Frontend React
    ├── src/
    │   ├── components/             # Componentes React
    │   │   ├── Header.jsx
    │   │   ├── HomePage.jsx
    │   │   ├── ProductsPage.jsx
    │   │   ├── AdminPage.jsx
    │   │   ├── ProductCard.jsx
    │   │   ├── TiendaForm.jsx
    │   │   └── ProductoForm.jsx
    │   ├── assets/                 # Recursos estáticos
    │   └── App.jsx                 # Componente principal
    ├── dist/                       # Archivos construidos para producción
    └── package.json                # Dependencias Node.js
```

## Instalación y Configuración

### Requisitos Previos
- Python 3.11+
- Node.js 20+
- pnpm

### Backend (Flask)

1. **Navegar al directorio del backend:**
   ```bash
   cd tienda_online_backend
   ```

2. **Activar el entorno virtual:**
   ```bash
   source venv/bin/activate
   ```

3. **Instalar dependencias:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Crear las tablas de la base de datos:**
   ```bash
   python create_tables.py
   ```

5. **Iniciar el servidor:**
   ```bash
   python src/main.py
   ```

   El backend estará disponible en: `http://localhost:5001`

### Frontend (React)

1. **Navegar al directorio del frontend:**
   ```bash
   cd tienda_online_frontend
   ```

2. **Instalar dependencias:**
   ```bash
   pnpm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   pnpm run dev --host
   ```

   El frontend estará disponible en: `http://localhost:5173`

## Uso de la Aplicación

### Página Principal
- Visualiza productos destacados
- Navega por las tiendas disponibles
- Accede al catálogo completo de productos

### Catálogo de Productos
- Filtra productos por categoría o tienda
- Busca productos específicos
- Visualiza detalles de cada producto

### Panel de Administración

#### Gestión de Tiendas
- **Crear nueva tienda**: Completa el formulario con nombre, descripción y datos de contacto
- **Editar tienda**: Modifica información existente
- **Subir logo**: Agrega imagen representativa de la tienda
- **Eliminar tienda**: Desactiva tiendas (soft delete)

#### Gestión de Productos
- **Crear nuevo producto**: Especifica nombre, precio, categoría, stock y tienda
- **Editar producto**: Actualiza información del producto
- **Subir imagen**: Agrega foto del producto
- **Marcar como destacado**: Resalta productos en la página principal
- **Eliminar producto**: Desactiva productos (soft delete)

## API Endpoints

### Tiendas
- `GET /api/tiendas` - Listar todas las tiendas
- `POST /api/tiendas` - Crear nueva tienda
- `GET /api/tiendas/{id}` - Obtener tienda específica
- `PUT /api/tiendas/{id}` - Actualizar tienda
- `DELETE /api/tiendas/{id}` - Eliminar tienda
- `POST /api/tiendas/{id}/upload-logo` - Subir logo

### Productos
- `GET /api/productos` - Listar productos (con filtros opcionales)
- `POST /api/productos` - Crear nuevo producto
- `GET /api/productos/{id}` - Obtener producto específico
- `PUT /api/productos/{id}` - Actualizar producto
- `DELETE /api/productos/{id}` - Eliminar producto
- `POST /api/productos/{id}/upload-imagen` - Subir imagen

### Utilidades
- `GET /api/categorias` - Listar categorías disponibles
- `POST /api/datos-ejemplo` - Crear datos de ejemplo

## Datos de Ejemplo

El sistema incluye datos de ejemplo que se pueden cargar ejecutando:

```bash
curl -X POST http://localhost:5001/api/datos-ejemplo
```

Esto creará:
- 3 tiendas de ejemplo (TechStore Cuba, Moda y Estilo, Casa y Hogar)
- 10 productos de ejemplo distribuidos entre las tiendas

## Tecnologías Utilizadas

### Backend
- **Flask**: Framework web de Python
- **SQLAlchemy**: ORM para base de datos
- **SQLite**: Base de datos ligera
- **Flask-CORS**: Manejo de CORS
- **Werkzeug**: Utilidades web

### Frontend
- **React**: Biblioteca de JavaScript para UI
- **Vite**: Herramienta de construcción
- **Tailwind CSS**: Framework de CSS
- **shadcn/ui**: Componentes de UI
- **Lucide React**: Iconos

## Características Técnicas

### Seguridad
- Validación de datos en frontend y backend
- Sanitización de nombres de archivos
- Tipos de archivo permitidos para imágenes

### Rendimiento
- Lazy loading de componentes
- Optimización de imágenes
- Consultas eficientes a la base de datos

### Usabilidad
- Interfaz intuitiva y fácil de usar
- Formularios con validación en tiempo real
- Mensajes de confirmación para acciones destructivas
- Diseño responsivo para todos los dispositivos

## Personalización

### Agregar Nuevas Categorías
Edita la lista de categorías en `tienda_online_frontend/src/components/ProductoForm.jsx`

### Modificar Estilos
Los estilos se pueden personalizar en `tienda_online_frontend/src/App.css`

### Agregar Nuevos Campos
1. Actualiza los modelos en el backend (`src/models/`)
2. Modifica las rutas de la API (`src/routes/`)
3. Actualiza los formularios en el frontend (`src/components/`)

## Solución de Problemas

### El backend no inicia
- Verifica que el entorno virtual esté activado
- Asegúrate de que todas las dependencias estén instaladas
- Revisa que el puerto 5001 no esté en uso

### El frontend no se conecta al backend
- Confirma que el backend esté ejecutándose en el puerto 5001
- Verifica la configuración de CORS
- Revisa las URLs en los componentes del frontend

### Error al subir imágenes
- Verifica que los directorios de upload existan
- Confirma que los tipos de archivo sean permitidos
- Revisa los permisos de escritura

## Contribución

Para contribuir al proyecto:

1. Crea una rama para tu funcionalidad
2. Implementa los cambios
3. Prueba tanto frontend como backend
4. Documenta los cambios realizados

## Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

