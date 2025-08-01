import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import TiendaForm from './TiendaForm.jsx'
import ProductoForm from './ProductoForm.jsx'
import { Plus, Store, Package, Edit, Trash2, Eye } from 'lucide-react'

const AdminPage = () => {
  const [tiendas, setTiendas] = useState([])
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [showTiendaForm, setShowTiendaForm] = useState(false)
  const [showProductoForm, setShowProductoForm] = useState(false)
  const [editingTienda, setEditingTienda] = useState(null)
  const [editingProducto, setEditingProducto] = useState(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [tiendasRes, productosRes] = await Promise.all([
        fetch('http://localhost:5000/api/tiendas'),
        fetch('http://localhost:5000/api/productos')
      ])
      
      const tiendasData = await tiendasRes.json()
      const productosData = await productosRes.json()
      
      setTiendas(tiendasData)
      setProductos(productosData)
    } catch (error) {
      console.error('Error al cargar datos:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleTiendaSubmit = async (tiendaData) => {
    try {
      const url = editingTienda 
        ? `http://localhost:5000/api/tiendas/${editingTienda.id}`
        : 'http://localhost:5000/api/tiendas'
      
      const method = editingTienda ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(tiendaData),
      })

      if (response.ok) {
        await fetchData()
        setShowTiendaForm(false)
        setEditingTienda(null)
      }
    } catch (error) {
      console.error('Error al guardar tienda:', error)
    }
  }

  const handleProductoSubmit = async (productoData) => {
    try {
      const url = editingProducto 
        ? `http://localhost:5000/api/productos/${editingProducto.id}`
        : 'http://localhost:5000/api/productos'
      
      const method = editingProducto ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productoData),
      })

      if (response.ok) {
        await fetchData()
        setShowProductoForm(false)
        setEditingProducto(null)
      }
    } catch (error) {
      console.error('Error al guardar producto:', error)
    }
  }

  const handleDeleteTienda = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta tienda?')) {
      try {
        const response = await fetch(`http://localhost:5000/api/tiendas/${id}`, {
          method: 'DELETE',
        })
        
        if (response.ok) {
          await fetchData()
        }
      } catch (error) {
        console.error('Error al eliminar tienda:', error)
      }
    }
  }

  const handleDeleteProducto = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      try {
        const response = await fetch(`http://localhost:5000/api/productos/${id}`, {
          method: 'DELETE',
        })
        
        if (response.ok) {
          await fetchData()
        }
      } catch (error) {
        console.error('Error al eliminar producto:', error)
      }
    }
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Panel de Administración</h1>
      </div>

      <Tabs defaultValue="tiendas" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="tiendas" className="flex items-center space-x-2">
            <Store className="h-4 w-4" />
            <span>Tiendas</span>
          </TabsTrigger>
          <TabsTrigger value="productos" className="flex items-center space-x-2">
            <Package className="h-4 w-4" />
            <span>Productos</span>
          </TabsTrigger>
        </TabsList>

        {/* Gestión de Tiendas */}
        <TabsContent value="tiendas" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Gestión de Tiendas</h2>
            <Button 
              onClick={() => {
                setEditingTienda(null)
                setShowTiendaForm(true)
              }}
              className="flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Nueva Tienda</span>
            </Button>
          </div>

          {showTiendaForm && (
            <TiendaForm
              tienda={editingTienda}
              onSubmit={handleTiendaSubmit}
              onCancel={() => {
                setShowTiendaForm(false)
                setEditingTienda(null)
              }}
            />
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tiendas.map((tienda) => (
              <Card key={tienda.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{tienda.nombre}</CardTitle>
                    <div className="flex space-x-1">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditingTienda(tienda)
                          setShowTiendaForm(true)
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteTienda(tienda.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-3 line-clamp-2">{tienda.descripcion}</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span>Productos:</span>
                      <Badge>{tienda.total_productos}</Badge>
                    </div>
                    {tienda.contacto_telefono && (
                      <div className="flex items-center justify-between">
                        <span>Teléfono:</span>
                        <span className="text-gray-600">{tienda.contacto_telefono}</span>
                      </div>
                    )}
                    {tienda.contacto_email && (
                      <div className="flex items-center justify-between">
                        <span>Email:</span>
                        <span className="text-gray-600 truncate">{tienda.contacto_email}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Gestión de Productos */}
        <TabsContent value="productos" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Gestión de Productos</h2>
            <Button 
              onClick={() => {
                setEditingProducto(null)
                setShowProductoForm(true)
              }}
              className="flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Nuevo Producto</span>
            </Button>
          </div>

          {showProductoForm && (
            <ProductoForm
              producto={editingProducto}
              tiendas={tiendas}
              onSubmit={handleProductoSubmit}
              onCancel={() => {
                setShowProductoForm(false)
                setEditingProducto(null)
              }}
            />
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productos.map((producto) => (
              <Card key={producto.id}>
                <CardContent className="p-4">
                  {producto.imagen ? (
                    <img
                      src={`http://localhost:5000${producto.imagen}`}
                      alt={producto.nombre}
                      className="w-full h-32 object-cover rounded-md mb-3"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x200?text=Sin+Imagen'
                      }}
                    />
                  ) : (
                    <div className="w-full h-32 bg-gray-200 rounded-md mb-3 flex items-center justify-center">
                      <span className="text-gray-400">Sin imagen</span>
                    </div>
                  )}
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold line-clamp-1">{producto.nombre}</h3>
                      <div className="flex space-x-1">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditingProducto(producto)
                            setShowProductoForm(true)
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeleteProducto(producto.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 line-clamp-2">{producto.descripcion}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-green-600">{formatPrice(producto.precio)}</span>
                      {producto.destacado && (
                        <Badge className="bg-red-500">Destacado</Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span>Stock: {producto.stock}</span>
                      <Badge variant="secondary">{producto.categoria}</Badge>
                    </div>
                    
                    <div className="text-xs text-gray-500">
                      Tienda: {producto.tienda_nombre}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default AdminPage

