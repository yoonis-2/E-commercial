import { createRoot } from 'react-dom/client'
import "./index.css"
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import CartConfig from './redux/store/store'
import { persistStore } from 'redux-persist'
import { PersistGate } from 'redux-persist/integration/react'

const persistor = persistStore(CartConfig)

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Provider store={CartConfig}>
    <PersistGate persistor={persistor}>
    <App />
    </PersistGate>
  </Provider>
  </BrowserRouter>,
)
