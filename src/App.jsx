import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Clients from './pages/Clients'
import ClientDetail from './pages/ClientDetail'
import AddClient from './pages/AddClient'
import Offers from './pages/Offers'
import AddOffer from './pages/AddOffer'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
    
      <main className="p-4 container mx-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/clients/:id" element={<ClientDetail />} />
          <Route path="/add-client" element={<AddClient />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/add-offer" element={<AddOffer />} />
        </Routes>
      </main>
    </div>
  )
}

export default App