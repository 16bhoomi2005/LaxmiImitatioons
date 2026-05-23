import Nav from './comp/nav'
import Home from './comp/home'
import Shop from './comp/shop'
import About from './comp/about'
import Contact from './comp/contact'
import Cart from './comp/cart'
import Search from './comp/search'
import ProtectedRoute from './ProtectedRoute';
import { BrowserRouter, Routes, Route } from "react-router-dom"

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Nav />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} /> {/* Home page route */}
            <Route path="/shop" element={<Shop />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
            <Route path="/search" element={<Search />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
