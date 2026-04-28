import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Auteurs from './pages/Auteurs'
import Livres from './pages/Livres'
import Affecter from './pages/Affecter'

export default function App() {
  return (
    <Routes>
      <Route path="/"         element={<Home />} />
      <Route path="/auteurs"  element={<Auteurs />} />
      <Route path="/livres"   element={<Livres />} />
      <Route path="/affecter" element={<Affecter />} />
    </Routes>
  )
}
