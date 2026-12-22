import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import './i18n';
import { registerSW } from 'virtual:pwa-register';
import { initWebsiteFont } from './lib/websiteFont';
import { initSiteTheme } from './lib/siteTheme';

// Apply the admin-chosen global font + theme (defaults apply until saved
// values arrive; index.html pre-paints the cached theme to avoid a flash).
initWebsiteFont();
initSiteTheme();

registerSW({
  onOfflineReady() {
    console.log('App ready to work offline');
  },
});

// Build/version updates are handled by UpdateAvailableBanner (no-store build-info.json check).
// Avoid automatic reloads that can interrupt active exam/homework/game workflows.

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
