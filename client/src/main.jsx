import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom' // Import this!
import { ShopContextProvider } from './context/ShopContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ShopContextProvider>
      <BrowserRouter> {/* Wrap App in BrowserRouter */}
        <App />
      </BrowserRouter>
    </ShopContextProvider>
  </React.StrictMode>,
)