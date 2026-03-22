import { Routes, Route } from 'react-router-dom'; // Import Routes
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NewArrivals from './components/NewArrivals';
import Features from './components/Features';
import Categories from './components/Categories';
import Footer from './components/Footer';
import Admin from './components/Admin';
import ProductDetails from './components/ProductDetails';
import Cart from './components/Cart';

// 1. Create a "Home" component that holds all the landing page sections
const Home = () => (
  <>
    <Hero />
    <NewArrivals />
    <Features />
    <Categories />
  </>
);

function App() {
  return (
    <div className="font-sans text-lorente-dark">
      <Navbar />
      
      {/* 2. Define the Addresses (Routes) */}
      <Routes>
        <Route path="/" element={<Home />} />           {/* http://localhost:5173/ */}
        <Route path="/admin" element={<Admin />} />     {/* http://localhost:5173/admin */}
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App;