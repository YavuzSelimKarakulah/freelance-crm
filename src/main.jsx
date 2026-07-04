import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import { AppProvider } from './context/AppContext.jsx' // EKLENDİ

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppProvider> {/* EKLENDİ */}
        <App />
      </AppProvider> {/* EKLENDİ */}
    </BrowserRouter>
  </React.StrictMode>,
)