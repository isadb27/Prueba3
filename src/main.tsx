import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Importar BrowserRouter para las rutas
import { BrowserRouter } from 'react-router-dom'

// Importar Provider y store de Redux
import { Provider } from 'react-redux'
import { store } from './store.ts'

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
