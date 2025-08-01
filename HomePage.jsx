import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import ProductCard from './ProductCard.jsx'
import { ChevronRight, TrendingUp, Star, Store } from 'lucide-react'

const HomePage = ({ onNavigate }) => {
  const [productosDestacados, setProductosDestacados] = useState([])
  const [tiendas, setTiendas] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      // Obtener productos destacados
      const productosRes = await fetch('http://localhost:5000/api/productos?destacados=true')
      const productosData = await productosRes.json()
      setProductosDestacados(productosData.slice(0, 6))

      // Obtener tiendas
      const tiendasRes = await fetch('http://localhost:5000/api/tiendas')
      const tiendasData = await tiendasRes.json()
      setTiendas(tiendasData.slice(0, 3))
    } catch (error) {
      console.error('Error al cargar datos:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8 md:p-12">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Bienvenido a TiendaOnline
          </h1>
          <p className="text-xl mb-6 opacity-90">
            Descubre productos increíbles de las mejores tiendas. 
            Gestiona tu inventario de manera fácil y eficiente.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => onNavigate('productos')}
              className="flex items-center"
            >
              Ver Productos
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => onNavigate('admin')}
              className="flex items-center bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              Panel de Administración
              <Store className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Productos Destacados */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Star className="h-6 w-6 text-yellow-500" />
            <h2 className="text-2xl font-bold">Productos Destacados</h2>
          </div>
          <Button 
            variant="outline"
            onClick={() => onNavigate('productos', { destacados: true })}
          >
            Ver todos
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
        
        {productosDestacados.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productosDestacados.map((producto) => (
              <ProductCard key={producto.id} producto={producto} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-gray-600">No hay productos destacados disponibles.</p>
            </CardContent>
          </Card>
        )}
      </section>

      {/* Tiendas Destacadas */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-6 w-6 text-green-500" />
            <h2 className="text-2xl font-bold">Tiendas Destacadas</h2>
          </div>
          <Button 
            variant="outline"
            onClick={() => onNavigate('admin')}
          >
            Gestionar tiendas
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
        
        {tiendas.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiendas.map((tienda) => (
              <Card key={tienda.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    {tienda.logo ? (
                      <img
                        src={`http://localhost:5000${tienda.logo}`}
                        alt={tienda.nombre}
                        className="h-12 w-12 rounded-full object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/48x48?text=T'
                        }}
                      />
                    ) : (
                      <div className="h-12 w-12 bg-gray-200 rounded-full flex items-center justify-center">
                        <Store className="h-6 w-6 text-gray-400" />
                      </div>
                    )}
                    <div>
                      <CardTitle className="text-lg">{tienda.nombre}</CardTitle>
                      <p className="text-sm text-gray-600">{tienda.total_productos} productos</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 line-clamp-2">{tienda.descripcion}</p>
                  <Button 
                    className="w-full mt-4" 
                    variant="outline"
                    onClick={() => onNavigate('productos', { tienda_id: tienda.id })}
                  >
                    Ver productos
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-gray-600">No hay tiendas disponibles.</p>
            </CardContent>
          </Card>
        )}
      </section>

      {/* Estadísticas */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {productosDestacados.length}+
            </div>
            <p className="text-gray-600">Productos Destacados</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {tiendas.length}+
            </div>
            <p className="text-gray-600">Tiendas Activas</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              100%
            </div>
            <p className="text-gray-600">Satisfacción</p>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

export default HomePage

