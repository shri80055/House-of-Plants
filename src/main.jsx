import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AuthProvider } from './context/AuthContext.jsx'
import { PlantProvider } from './context/PlantContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { OrderProvider } from './context/OrderContext.jsx'
import { Toaster } from 'react-hot-toast'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <PlantProvider>
        <CartProvider>
          <OrderProvider>
            <Toaster position="top-right" />
            <App />
          </OrderProvider>
        </CartProvider>
      </PlantProvider>
    </AuthProvider>
  </React.StrictMode>,
)
