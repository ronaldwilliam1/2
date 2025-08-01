import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Save, X, Upload } from 'lucide-react'

const TiendaForm = ({ tienda, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    contacto_telefono: '',
    contacto_email: '',
    contacto_direccion: ''
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (tienda) {
      setFormData({
        nombre: tienda.nombre || '',
        descripcion: tienda.descripcion || '',
        contacto_telefono: tienda.contacto_telefono || '',
        contacto_email: tienda.contacto_email || '',
        contacto_direccion: tienda.contacto_direccion || ''
      })
    }
  }, [tienda])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.nombre.trim()) {
      alert('El nombre de la tienda es requerido')
      return
    }

    setLoading(true)
    try {
      await onSubmit(formData)
    } catch (error) {
      console.error('Error al guardar tienda:', error)
      alert('Error al guardar la tienda')
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file || !tienda) return

    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch(`http://localhost:5000/api/tiendas/${tienda.id}/upload-logo`, {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        alert('Logo subido correctamente')
      } else {
        alert('Error al subir el logo')
      }
    } catch (error) {
      console.error('Error al subir logo:', error)
      alert('Error al subir el logo')
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {tienda ? 'Editar Tienda' : 'Nueva Tienda'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre de la tienda *</Label>
              <Input
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Ej: TechStore Cuba"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contacto_telefono">Teléfono</Label>
              <Input
                id="contacto_telefono"
                name="contacto_telefono"
                value={formData.contacto_telefono}
                onChange={handleChange}
                placeholder="Ej: +53 5555-1234"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contacto_email">Email</Label>
            <Input
              id="contacto_email"
              name="contacto_email"
              type="email"
              value={formData.contacto_email}
              onChange={handleChange}
              placeholder="Ej: info@techstore.cu"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción</Label>
            <Textarea
              id="descripcion"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              placeholder="Describe tu tienda..."
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contacto_direccion">Dirección</Label>
            <Textarea
              id="contacto_direccion"
              name="contacto_direccion"
              value={formData.contacto_direccion}
              onChange={handleChange}
              placeholder="Dirección completa de la tienda"
              rows={2}
            />
          </div>

          {tienda && (
            <div className="space-y-2">
              <Label htmlFor="logo">Logo de la tienda</Label>
              <div className="flex items-center space-x-2">
                <Input
                  id="logo"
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

export default TiendaForm

