import { useState } from 'react'
import Header from './components/Header.jsx'
import HomePage from './components/HomePage.jsx'
import ProductsPage from './components/ProductsPage.jsx'
import AdminPage from './components/AdminPage.jsx'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('home')
  const [viewFilters, setViewFilters] = useState({})

  const handleNavigate = (view, filters = {}) => {
    setCurrentView(view)
    setViewFilters(filters)
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />
      case 'productos':
        return <ProductsPage filters={viewFilters} />
      case 'admin':
        return <AdminPage />
      default:
        return <HomePage onNavigate={handleNavigate} />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNavigate={handleNavigate} currentView={currentView} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderCurrentView()}
      </main>
      
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">TiendaOnline</h3>
              <p className="text-gray-600">
                Plataforma de comercio electrónico para gestionar tiendas y productos de manera fácil y eficiente.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Enlaces útiles</h3>
              <ul className="space-y-2 text-gray-600">
                <li>
                  <button 
                    onClick={() => handleNavigate('home')}
                    className="hover:text-gray-900 transition-colors"
                  >
                    Inicio
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavigate('productos')}
                    className="hover:text-gray-900 transition-colors"
                  >
                    Productos
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavigate('admin')}
                    className="hover:text-gray-900 transition-colors"
                  >
                    Administración
                  </button>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Contacto</h3>
              <div className="space-y-2 text-gray-600">
                <p>Email: info@tiendaonline.com</p>
                <p>Teléfono: +53 5555-0000</p>
                <p>Dirección: La Habana, Cuba</p>
              </div>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-gray-600">
            <p>&copy; 2025 TiendaOnline. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

