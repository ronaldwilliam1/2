from flask import Blueprint, request, jsonify
from src.models.user import db
from src.models.producto import Producto
from src.models.tienda import Tienda
import os
from werkzeug.utils import secure_filename

producto_bp = Blueprint('producto', __name__)

UPLOAD_FOLDER = 'src/static/uploads/productos'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@producto_bp.route('/productos', methods=['GET'])
def get_productos():
    """Obtener todos los productos con filtros opcionales"""
    categoria = request.args.get('categoria')
    tienda_id = request.args.get('tienda_id')
    destacados = request.args.get('destacados')
    busqueda = request.args.get('q')
    
    query = Producto.query.filter_by(activo=True)
    
    if categoria:
        query = query.filter_by(categoria=categoria)
    if tienda_id:
        query = query.filter_by(tienda_id=tienda_id)
    if destacados == 'true':
        query = query.filter_by(destacado=True)
    if busqueda:
        query = query.filter(Producto.nombre.contains(busqueda))
    
    productos = query.all()
    return jsonify([producto.to_dict() for producto in productos])

@producto_bp.route('/productos/<int:producto_id>', methods=['GET'])
def get_producto(producto_id):
    """Obtener un producto específico"""
    producto = Producto.query.get_or_404(producto_id)
    return jsonify(producto.to_dict())

@producto_bp.route('/productos', methods=['POST'])
def create_producto():
    """Crear un nuevo producto"""
    data = request.get_json()
    
    if not data or 'nombre' not in data or 'precio' not in data or 'tienda_id' not in data:
        return jsonify({'error': 'Nombre, precio y tienda_id son requeridos'}), 400
    
    # Verificar que la tienda existe
    tienda = Tienda.query.get(data['tienda_id'])
    if not tienda:
        return jsonify({'error': 'La tienda especificada no existe'}), 400
    
    producto = Producto(
        nombre=data['nombre'],
        descripcion=data.get('descripcion', ''),
        precio=float(data['precio']),
        categoria=data.get('categoria', ''),
        stock=int(data.get('stock', 0)),
        destacado=data.get('destacado', False),
        tienda_id=data['tienda_id']
    )
    
    db.session.add(producto)
    db.session.commit()
    
    return jsonify(producto.to_dict()), 201

@producto_bp.route('/productos/<int:producto_id>', methods=['PUT'])
def update_producto(producto_id):
    """Actualizar un producto"""
    producto = Producto.query.get_or_404(producto_id)
    data = request.get_json()
    
    if 'nombre' in data:
        producto.nombre = data['nombre']
    if 'descripcion' in data:
        producto.descripcion = data['descripcion']
    if 'precio' in data:
        producto.precio = float(data['precio'])
    if 'categoria' in data:
        producto.categoria = data['categoria']
    if 'stock' in data:
        producto.stock = int(data['stock'])
    if 'destacado' in data:
        producto.destacado = data['destacado']
    
    db.session.commit()
    return jsonify(producto.to_dict())

@producto_bp.route('/productos/<int:producto_id>', methods=['DELETE'])
def delete_producto(producto_id):
    """Eliminar un producto (marcar como inactivo)"""
    producto = Producto.query.get_or_404(producto_id)
    producto.activo = False
    db.session.commit()
    return jsonify({'message': 'Producto eliminado correctamente'})

@producto_bp.route('/productos/<int:producto_id>/upload-imagen', methods=['POST'])
def upload_imagen(producto_id):
    """Subir imagen para un producto"""
    producto = Producto.query.get_or_404(producto_id)
    
    if 'file' not in request.files:
        return jsonify({'error': 'No se encontró archivo'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No se seleccionó archivo'}), 400
    
    if file and allowed_file(file.filename):
        # Crear directorio si no existe
        os.makedirs(UPLOAD_FOLDER, exist_ok=True)
        
        filename = secure_filename(f"producto_{producto_id}_{file.filename}")
        file_path = os.path.join(UPLOAD_FOLDER, filename)
        file.save(file_path)
        
        # Actualizar ruta en la base de datos
        producto.imagen = f"/uploads/productos/{filename}"
        db.session.commit()
        
        return jsonify({'message': 'Imagen subida correctamente', 'imagen_url': producto.imagen})
    
    return jsonify({'error': 'Tipo de archivo no permitido'}), 400

@producto_bp.route('/categorias', methods=['GET'])
def get_categorias():
    """Obtener todas las categorías disponibles"""
    categorias = db.session.query(Producto.categoria).filter(
        Producto.categoria.isnot(None),
        Producto.categoria != '',
        Producto.activo == True
    ).distinct().all()
    
    return jsonify([cat[0] for cat in categorias if cat[0]])

