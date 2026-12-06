import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { ToastContainer } from "react-toastify"
import RouteList from './routes.jsx'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { persistedStore, store } from './redux/store.js'

import './index.css'

const persistLoading = (
  <div className="flex min-h-screen items-center justify-center bg-slate-50">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-primary" />
  </div>
);

const app = (
  <StrictMode>

    <Provider store={store}>
      <PersistGate loading={persistLoading} persistor={persistedStore}>
        <RouteList />
      </PersistGate>
    </Provider>

    <ToastContainer
      position="bottom-left"
      autoClose={3500}
      newestOnTop
      closeOnClick
      pauseOnHover
      theme="colored"
    />
  </StrictMode>
);

const rootElement = document.getElementById('root');

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
