import { createRoot } from 'react-dom/client'
import "./index.css"
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import CartConfig from './redux/store/store'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Provider store={CartConfig}>
    <App />
  </Provider>
  </BrowserRouter>,
)
