import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Checkbox } from '@/components/ui/checkbox.jsx'
import { Save, X, Upload } from 'lucide-react'

const ProductoForm = ({ producto, tiendas, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    categoria: '',
    stock: '',
    destacado: false,
    tienda_id: ''
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (producto) {
      setFormData({
        nombre: producto.nombre || '',
        descripcion: producto.descripcion || '',
        precio: producto.precio?.toString() || '',
        categoria: producto.categoria || '',
        stock: producto.stock?.toString() || '',
        destacado: producto.destacado || false,
        tienda_id: producto.tienda_id?.toString() || ''
      })
    }
  }, [producto])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.nombre.trim()) {
      alert('El nombre del producto es requerido')
      return
    }

    if (!formData.precio || parseFloat(formData.precio) <= 0) {
      alert('El precio debe ser mayor a 0')
      return
    }

    if (!formData.tienda_id) {
      alert('Debe seleccionar una tienda')
      return
    }

    setLoading(true)
    try {
      const submitData = {
        ...formData,
        precio: parseFloat(formData.precio),
        stock: parseInt(formData.stock) || 0,
        tienda_id: parseInt(formData.tienda_id)
      }
      await onSubmit(submitData)
    } catch (error) {
      console.error('Error al guardar producto:', error)
      alert('Error al guardar el producto')
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file || !producto) return

    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch(`http://localhost:5000/api/productos/${producto.id}/upload-imagen`, {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        alert('Imagen subida correctamente')
      } else {
        alert('Error al subir la imagen')
      }
    } catch (error) {
      console.error('Error al subir imagen:', error)
      alert('Error al subir la imagen')
    }
  }

  const categorias = [
    'Celulares',
    'Computadoras',
    'Accesorios',
    'Ropa Hombre',
    'Ropa Mujer',
    'Calzado',
    'Textiles',
    'Iluminación',
    'Cocina',
    'Hogar',
    'Electrónicos',
    'Deportes',
    'Libros',
    'Juguetes',
    'Otros'
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {producto ? 'Editar Producto' : 'Nuevo Producto'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre del producto *</Label>
              <Input
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Ej: iPhone 14 Pro"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="precio">Precio (USD) *</Label>
              <Input
                id="precio"
                name="precio"
                type="number"
                step="0.01"
                min="0"
                value={formData.precio}
                onChange={handleChange}
                placeholder="0.00"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="categoria">Categoría</Label>
              <Select value={formData.categoria} onValueChange={(value) => handleSelectChange('categoria', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar categoría" />
                </SelectTrigger>
                <SelectContent>
                  {categorias.map((categoria) => (
                    <SelectItem key={categoria} value={categoria}>
                      {categoria}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="stock">Stock disponible</Label>
              <Input
                id="stock"
                name="stock"
                type="number"
                min="0"
                value={formData.stock}
                onChange={handleChange}
                placeholder="0"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tienda_id">Tienda *</Label>
            <Select value={formData.tienda_id} onValueChange={(value) => handleSelectChange('tienda_id', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar tienda" />
              </SelectTrigger>
              <SelectContent>
                {tiendas.map((tienda) => (
                  <SelectItem key={tienda.id} value={tienda.id.toString()}>
                    {tienda.nombre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción</Label>
            <Textarea
              id="descripcion"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              placeholder="Describe el producto..."
              rows={3}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="destacado"
              checked={formData.destacado}
              onCheckedChange={(checked) => handleSelectChange('destacado', checked)}
            />
            <Label htmlFor="destacado">Producto destacado</Label>
          </div>

          {producto && (
            <div className="space-y-2">
              <Label htmlFor="imagen">Imagen del producto</Label>
              <div className="flex items-center space-x-2">
                <Input
                  id="imagen"
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="flex-1"
                />
                <Button type="button" variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Subir
                </Button>
              </div>
              <p className="text-xs text-gray-500">
                Formatos soportados: PNG, JPG, JPEG, GIF, WEBP
              </p>
            </div>
          )}

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              <X className="h-4 w-4 mr-2" />
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              <Save className="h-4 w-4 mr-2" />
              {loading ? 'Guardando...' : 'Guardar'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default ProductoForm

