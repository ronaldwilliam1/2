from flask import Blueprint, jsonify
from src.models.user import db
from src.models.tienda import Tienda
from src.models.producto import Producto

datos_bp = Blueprint('datos', __name__)

@datos_bp.route('/datos-ejemplo', methods=['POST'])
def crear_datos_ejemplo():
    """Crear datos de ejemplo para pruebas"""
    try:
        # Crear tiendas de ejemplo
        tienda1 = Tienda(
            nombre="TechStore Cuba",
            descripcion="Tienda especializada en tecnología y electrónicos",
            contacto_telefono="+53 5555-1234",
            contacto_email="info@techstore.cu",
            contacto_direccion="Calle 23 #456, Vedado, La Habana"
        )
        
        tienda2 = Tienda(
            nombre="Moda y Estilo",
            descripcion="Ropa y accesorios de moda para toda la familia",
            contacto_telefono="+53 5555-5678",
            contacto_email="ventas@modayestilo.cu",
            contacto_direccion="Avenida 5ta #789, Miramar, La Habana"
        )
        
        tienda3 = Tienda(
            nombre="Casa y Hogar",
            descripcion="Todo para el hogar y la decoración",
            contacto_telefono="+53 5555-9012",
            contacto_email="contacto@casayhogar.cu",
            contacto_direccion="Calle Real #123, Centro Habana"
        )
        
        db.session.add_all([tienda1, tienda2, tienda3])
        db.session.commit()
        
        # Crear productos de ejemplo
        productos = [
            # Productos de TechStore Cuba
            Producto(
                nombre="iPhone 14 Pro",
                descripcion="Smartphone Apple iPhone 14 Pro con 128GB de almacenamiento",
                precio=1200.00,
                categoria="Celulares",
                stock=10,
                destacado=True,
                tienda_id=tienda1.id
            ),
            Producto(
                nombre="MacBook Air M2",
                descripcion="Laptop Apple MacBook Air con chip M2, 8GB RAM, 256GB SSD",
                precio=1500.00,
                categoria="Computadoras",
                stock=5,
                destacado=True,
                tienda_id=tienda1.id
            ),
            Producto(
                nombre="AirPods Pro",
                descripcion="Auriculares inalámbricos Apple AirPods Pro con cancelación de ruido",
                precio=250.00,
                categoria="Accesorios",
                stock=20,
                destacado=False,
                tienda_id=tienda1.id
            ),
            Producto(
                nombre="Samsung Galaxy S23",
                descripcion="Smartphone Samsung Galaxy S23 con 256GB de almacenamiento",
                precio=900.00,
                categoria="Celulares",
                stock=15,
                destacado=True,
                tienda_id=tienda1.id
            ),
            
            # Productos de Moda y Estilo
            Producto(
                nombre="Camisa Polo Hombre",
                descripcion="Camisa polo de algodón 100% para hombre, disponible en varios colores",
                precio=35.00,
                categoria="Ropa Hombre",
                stock=50,
                destacado=False,
                tienda_id=tienda2.id
            ),
            Producto(
                nombre="Vestido Casual Mujer",
                descripcion="Vestido casual elegante para mujer, perfecto para cualquier ocasión",
                precio=65.00,
                categoria="Ropa Mujer",
                stock=30,
                destacado=True,
                tienda_id=tienda2.id
            ),
            Producto(
                nombre="Zapatillas Deportivas",
                descripcion="Zapatillas deportivas cómodas y resistentes para actividades físicas",
                precio=80.00,
                categoria="Calzado",
                stock=25,
                destacado=True,
                tienda_id=tienda2.id
            ),
            
            # Productos de Casa y Hogar
            Producto(
                nombre="Juego de Sábanas",
                descripcion="Juego de sábanas de algodón suave para cama matrimonial",
                precio=45.00,
                categoria="Textiles",
                stock=40,
                destacado=False,
                tienda_id=tienda3.id
            ),
            Producto(
                nombre="Lámpara de Mesa",
                descripcion="Lámpara de mesa moderna con base de madera y pantalla de tela",
                precio=75.00,
                categoria="Iluminación",
                stock=15,
                destacado=True,
                tienda_id=tienda3.id
            ),
            Producto(
                nombre="Set de Cocina",
                descripcion="Set completo de utensilios de cocina en acero inoxidable",
                precio=120.00,
                categoria="Cocina",
                stock=12,
                destacado=True,
                tienda_id=tienda3.id
            )
        ]
        
        db.session.add_all(productos)
        db.session.commit()
        
        return jsonify({
            'message': 'Datos de ejemplo creados correctamente',
            'tiendas_creadas': 3,
            'productos_creados': 10
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Error al crear datos de ejemplo: {str(e)}'}), 500

