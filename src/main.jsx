import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import './styles/global.css';

const rootElement = document.getElementById('root');
const app = (
  <HelmetProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </HelmetProvider>
);

if (rootElement.innerHTML.trim() === '<!--app-html-->') {
  createRoot(rootElement).render(app);
} else {
  hydrateRoot(rootElement, app, {
    onRecoverableError(error, errorInfo) {
      console.error('Portfolio hydration error:', error, errorInfo.componentStack);
    },
  });
}
