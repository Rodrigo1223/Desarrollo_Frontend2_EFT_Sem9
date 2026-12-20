import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from './app/store.js';
import App from './App.jsx';
import './index.css';

async function habilitarMocksSiCorresponde() {
  if (!import.meta.env.DEV) {
    return;
  }

  try {
    const { worker } = await import('./mocks/browser.js');
    await worker.start({ onUnhandledRequest: 'bypass' });
  } catch (error) {
    console.warn('No fue posible iniciar MSW en desarrollo:', error);
  }
}

habilitarMocksSiCorresponde().finally(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Provider store={store}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Provider>
    </StrictMode>
  );
});