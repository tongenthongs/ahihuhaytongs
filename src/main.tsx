import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// 1. RENDER REACT MAIN ROOT INSTANTLY (Non-blocking)
const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

// 2. SAFE PWA EVENT LISTENER & SERVICE WORKER REGISTRATION (Async / Non-blocking)
if (typeof window !== 'undefined') {
  (window as any).deferredPWAInstallPrompt = (window as any).deferredPWAInstallPrompt || null;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    (window as any).deferredPWAInstallPrompt = e;
    (window as any).deferredPWAEvent = e;
    console.log("✅ [PWA DEBUG] Native PWA Install Prompt ready.");
  });

  window.addEventListener('appinstalled', () => {
    (window as any).deferredPWAInstallPrompt = null;
    (window as any).deferredPWAEvent = null;
    try {
      localStorage.setItem('pwa_installed', 'true');
    } catch (err) {}
    console.log("🎉 [PWA DEBUG] App successfully installed.");
  });

  // Non-blocking Service Worker registration wrapped safely
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      try {
        navigator.serviceWorker.register('/sw.js')
          .then((registration) => {
            console.log('✅ [SW DEBUG] Service Worker registered with scope:', registration.scope);
          })
          .catch((error) => {
            console.warn('⚠️ [SW DEBUG] Service Worker registration skipped/failed:', error);
          });
      } catch (err) {
        console.warn('⚠️ [SW DEBUG] Service Worker unsupported in this iframe context:', err);
      }
    });
  }
}


