import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Search, ShoppingCart, Heart, BarChart3, Store } from 'lucide-react'
import shopIcon from '../assets/shop-icon.png'

const Header = ({ onNavigate, currentView }) => {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    onNavigate('productos', { search: searchTerm })
  }

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <img src={shopIcon} alt="Tienda Online" className="h-8 w-8" />
            <span className="text-xl font-bold text-gray-900">TiendaOnline</span>
          </div>

          {/* Barra de búsqueda */}
          <div className="flex-1 max-w-lg mx-8">
            <form onSubmit={handleSearch} className="relative">
              <Input
                type="text"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </form>
          </div>

          {/* Navegación */}
          <nav className="flex items-center space-x-4">
            <Button
              variant={currentView === 'home' ? 'default' : 'ghost'}
              onClick={() => onNavigate('home')}
              className="flex items-center space-x-1"
            >
              <Store className="h-4 w-4" />
              <span>Inicio</span>
            </Button>
            
            <Button
              variant={currentView === 'productos' ? 'default' : 'ghost'}
              onClick={() => onNavigate('productos')}
              className="flex items-center space-x-1"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Productos</span>
            </Button>

            <Button
              variant={currentView === 'admin' ? 'default' : 'ghost'}
              onClick={() => onNavigate('admin')}
              className="flex items-center space-x-1"
            >
              <BarChart3 className="h-4 w-4" />
              <span>Administrar</span>
            </Button>

            <div className="flex items-center space-x-2 text-gray-600">
              <Heart className="h-5 w-5" />
              <span className="text-sm">0</span>
              <ShoppingCart className="h-5 w-5" />
              <span className="text-sm">0</span>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header

