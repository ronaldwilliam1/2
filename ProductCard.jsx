import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardFooter } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Heart, ShoppingCart, Star } from 'lucide-react'

const ProductCard = ({ producto, onEdit }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
  }

  return (
    <Card className="group hover:shadow-lg transition-shadow duration-200">
      <CardContent className="p-4">
        <div className="relative">
          {producto.imagen ? (
            <img
              src={`http://localhost:5000${producto.imagen}`}
              alt={producto.nombre}
              className="w-full h-48 object-cover rounded-md mb-3"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x200?text=Sin+Imagen'
              }}
            />
          ) : (
            <div className="w-full h-48 bg-gray-200 rounded-md mb-3 flex items-center justify-center">
              <span className="text-gray-400">Sin imagen</span>
            </div>
          )}
          
          {producto.destacado && (
            <Badge className="absolute top-2 left-2 bg-red-500">
              Destacado
            </Badge>
          )}
          
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button size="sm" variant="outline" className="h-8 w-8 p-0">
              <Heart className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-lg line-clamp-2">{producto.nombre}</h3>
          
          {producto.descripcion && (
            <p className="text-sm text-gray-600 line-clamp-2">{producto.descripcion}</p>
          )}
          
          <div className="flex items-center space-x-2">
            <Badge variant="secondary">{producto.categoria}</Badge>
            {producto.tienda_nombre && (
              <span className="text-xs text-gray-500">por {producto.tienda_nombre}</span>
            )}
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-green-600">
              {formatPrice(producto.precio)}
            </span>
            
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm text-gray-600">4.5</span>
            </div>
          </div>
          
          {producto.stock !== undefined && (
            <div className="text-sm text-gray-600">
              Stock: {producto.stock > 0 ? producto.stock : 'Agotado'}
            </div>
          )}
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0 space-x-2">
        <Button className="flex-1" disabled={producto.stock === 0}>
          <ShoppingCart className="h-4 w-4 mr-2" />
          Agregar al carrito
        </Button>
        
        {onEdit && (
          <Button variant="outline" onClick={() => onEdit(producto)}>
            Editar
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}

export default ProductCard

