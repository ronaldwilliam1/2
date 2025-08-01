# Estructura del Proyecto - Tienda Online

## Características principales

### Frontend (React)
- **Página de inicio**: Carrusel de productos destacados, categorías, productos más vendidos
- **Catálogo de productos**: Grid de productos con filtros y búsqueda
- **Página de producto**: Detalles del producto con imágenes
- **Panel de administración**: Para gestionar tiendas y productos
- **Diseño responsivo**: Compatible con móviles y escritorio

### Backend (Flask)
- **API REST**: Para gestionar tiendas y productos
- **Base de datos SQLite**: Para almacenar información
- **Subida de archivos**: Para imágenes de productos y tiendas
- **CORS**: Para permitir comunicación frontend-backend

## Estructura de datos

### Tiendas
- ID único
- Nombre de la tienda
- Descripción
- Logo/imagen
- Información de contacto
- Fecha de creación

### Productos
- ID único
- Nombre del producto
- Descripción
- Precio
- Imagen
- Categoría
- Tienda asociada
- Stock disponible
- Fecha de creación

## Funcionalidades del panel de administración
- **Gestión de tiendas**: Crear, editar, eliminar tiendas
- **Gestión de productos**: Crear, editar, eliminar productos
- **Subida de imágenes**: Interfaz drag & drop para imágenes
- **Vista previa**: Ver cómo se ve el sitio público

## Tecnologías
- **Frontend**: React, CSS3, JavaScript ES6+
- **Backend**: Flask, SQLAlchemy, SQLite
- **Estilos**: CSS moderno con Flexbox/Grid
- **Iconos**: Font Awesome o similar

