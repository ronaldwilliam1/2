from flask import Blueprint, request, jsonify
from src.models.user import db
from src.models.tienda import Tienda
from src.models.producto import Producto
import os
from werkzeug.utils import secure_filename

tienda_bp = Blueprint('tienda', __name__)

UPLOAD_FOLDER = 'src/static/uploads/tiendas'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@tienda_bp.route('/tiendas', methods=['GET'])
def get_tiendas():
    """Obtener todas las tiendas"""
    tiendas = Tienda.query.filter_by(activa=True).all()
    return jsonify([tienda.to_dict() for tienda in tiendas])

@tienda_bp.route('/tiendas/<int:tienda_id>', methods=['GET'])
def get_tienda(tienda_id):
    """Obtener una tienda específica"""
    tienda = Tienda.query.get_or_404(tienda_id)
    return jsonify(tienda.to_dict())

@tienda_bp.route('/tiendas', methods=['POST'])
def create_tienda():
    """Crear una nueva tienda"""
    data = request.get_json()
    
    if not data or 'nombre' not in data:
        return jsonify({'error': 'El nombre de la tienda es requerido'}), 400
    
    tienda = Tienda(
        nombre=data['nombre'],
        descripcion=data.get('descripcion', ''),
        contacto_telefono=data.get('contacto_telefono', ''),
        contacto_email=data.get('contacto_email', ''),
        contacto_direccion=data.get('contacto_direccion', '')
    )
    
    db.session.add(tienda)
    db.session.commit()
    
    return jsonify(tienda.to_dict()), 201

@tienda_bp.route('/tiendas/<int:tienda_id>', methods=['PUT'])
def update_tienda(tienda_id):
    """Actualizar una tienda"""
    tienda = Tienda.query.get_or_404(tienda_id)
    data = request.get_json()
    
    if 'nombre' in data:
        tienda.nombre = data['nombre']
    if 'descripcion' in data:
        tienda.descripcion = data['descripcion']
    if 'contacto_telefono' in data:
        tienda.contacto_telefono = data['contacto_telefono']
    if 'contacto_email' in data:
        tienda.contacto_email = data['contacto_email']
    if 'contacto_direccion' in data:
        tienda.contacto_direccion = data['contacto_direccion']
    
    db.session.commit()
    return jsonify(tienda.to_dict())

@tienda_bp.route('/tiendas/<int:tienda_id>', methods=['DELETE'])
def delete_tienda(tienda_id):
    """Eliminar una tienda (marcar como inactiva)"""
    tienda = Tienda.query.get_or_404(tienda_id)
    tienda.activa = False
    db.session.commit()
    return jsonify({'message': 'Tienda eliminada correctamente'})

@tienda_bp.route('/tiendas/<int:tienda_id>/upload-logo', methods=['POST'])
def upload_logo(tienda_id):
    """Subir logo para una tienda"""
    tienda = Tienda.query.get_or_404(tienda_id)
    
    if 'file' not in request.files:
        return jsonify({'error': 'No se encontró archivo'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No se seleccionó archivo'}), 400
    
    if file and allowed_file(file.filename):
        # Crear directorio si no existe
        os.makedirs(UPLOAD_FOLDER, exist_ok=True)
        
        filename = secure_filename(f"tienda_{tienda_id}_{file.filename}")
        file_path = os.path.join(UPLOAD_FOLDER, filename)
        file.save(file_path)
        
        # Actualizar ruta en la base de datos
        tienda.logo = f"/uploads/tiendas/{filename}"
        db.session.commit()
        
        return jsonify({'message': 'Logo subido correctamente', 'logo_url': tienda.logo})
    
    return jsonify({'error': 'Tipo de archivo no permitido'}), 400

@tienda_bp.route('/tiendas/<int:tienda_id>/productos', methods=['GET'])
def get_productos_tienda(tienda_id):
    """Obtener productos de una tienda específica"""
    tienda = Tienda.query.get_or_404(tienda_id)
    productos = Producto.query.filter_by(tienda_id=tienda_id, activo=True).all()
    return jsonify([producto.to_dict() for producto in productos])

