import os
import sys
sys.path.insert(0, os.path.dirname(__file__))

from flask import Flask
from src.models.user import db

# Importar todos los modelos para que SQLAlchemy los registre
from src.models.tienda import Tienda
from src.models.producto import Producto

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{os.path.join(os.path.dirname(__file__), 'src', 'database', 'app.db')}"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

with app.app_context():
    # Eliminar todas las tablas
    db.drop_all()
    # Crear todas las tablas
    db.create_all()
    print("Tablas creadas exitosamente")
    print("Tablas disponibles:", db.engine.table_names())

