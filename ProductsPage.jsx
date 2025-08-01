import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import ProductCard from './ProductCard.jsx'
import { Search, Filter, Grid, List } from 'lucide-react'

const ProductsPage = ({ filters = {} }) => {
  const [productos, setProductos] = useState([])
  const [categorias, setCategorias] = useState([])
  const [tiendas, setTiendas] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState(filters.search || '')
  const [selectedCategoria, setSelectedCategoria] = useState('')
  const [selectedTienda, setSelectedTienda] = useState(filters.tienda_id || '')
  const [viewMode, setViewMode] = useState('grid')

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    fetchProductos()
  }, [searchTerm, selectedCategoria, selectedTienda, filters])

  const fetchData = async () => {
    try {
      // Obtener categorías
      const categoriasRes = await fetch('http://localhost:5000/api/categorias')
      const categoriasData = await categoriasRes.json()
      setCategorias(categoriasData)

      // Obtener tiendas
      const tiendasRes = await fetch('http://localhost:5000/api/tiendas')
      const tiendasData = await tiendasRes.json()
      setTiendas(tiendasData)
    } catch (error) {
      console.error('Error al cargar datos:', error)
    }
  }

  const fetchProductos = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      
      if (searchTerm) params.append('q', searchTerm)
      if (selectedCategoria) params.append('categoria', selectedCategoria)
      if (selectedTienda) params.append('tienda_id', selectedTienda)
      if (filters.destacados) params.append('destacados', 'true')

      const response = await fetch(`http://localhost:5000/api/productos?${params}`)
      const data = await response.json()
      setProductos(data)
    } catch (error) {
      console.error('Error al cargar productos:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    fetchProductos()
  }

  const clearFilters = () => {
    setSearchTerm('')
    setSelectedCategoria('')
    setSelectedTienda('')
  }

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Catálogo de Productos</h1>
          <p className="text-gray-600">
            {productos.length} producto{productos.length !== 1 ? 's' : ''} encontrado{productos.length !== 1 ? 's' : ''}
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('grid')}
          >
            <Grid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Filtros */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Búsqueda */}
            <form onSubmit={handleSearch} className="flex-1">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Buscar productos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              </div>
            </form>

            {/* Filtro por categoría */}
            <Select value={selectedCategoria} onValueChange={setSelectedCategoria}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Todas las categorías" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Todas las categorías</SelectItem>
                {categorias.map((categoria) => (
                  <SelectItem key={categoria} value={categoria}>
                    {categoria}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Filtro por tienda */}
            <Select value={selectedTienda} onValueChange={setSelectedTienda}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Todas las tiendas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Todas las tiendas</SelectItem>
                {tiendas.map((tienda) => (
                  <SelectItem key={tienda.id} value={tienda.id.toString()}>
                    {tienda.nombre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Botones de acción */}
            <div className="flex space-x-2">
              <Button type="submit" onClick={handleSearch}>
                <Filter className="h-4 w-4 mr-2" />
                Filtrar
              </Button>
              <Button variant="outline" onClick={clearFilters}>
                Limpiar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de productos */}
      {loading ? (
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-4 text-gray-600">Cargando productos...</p>
          </div>
        </div>
      ) : productos.length > 0 ? (
        <div className={
          viewMode === 'grid' 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            : "space-y-4"
        }>
          {productos.map((producto) => (
            <ProductCard key={producto.id} producto={producto} />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No se encontraron productos</h3>
            <p className="text-gray-600 mb-4">
              Intenta ajustar los filtros o buscar con otros términos.
            </p>
            <Button onClick={clearFilters}>
              Limpiar filtros
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default ProductsPage

