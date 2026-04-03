import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { ToastContainer } from "react-toastify"
import RouteList from './routes.jsx'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { persistedStore, store } from './redux/store.js'

import './index.css'

const app = (
  <StrictMode>

    <Provider store={store}>
      <PersistGate loading={null} persistor={persistedStore}>
        <RouteList />
      </PersistGate>
    </Provider>

    <ToastContainer position="top-center" theme="colored" />
  </StrictMode>
);

const rootElement = document.getElementById('root');

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
