import React from 'react'
import ReactDOM from 'react-dom/client'
import App from "./app/App"
import './styles/index.css'
import { resetIfRequested } from "./app/lib/storage"

// `?reset` in the URL clears the demo data saved on this device
resetIfRequested()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
