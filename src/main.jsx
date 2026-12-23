// main.jsx
// Vite entry point. StrictMode stays off - see the note in the original.
import { createRoot } from 'react-dom/client';
import './i18n';
import './index.css';
import App from './App.jsx';
import { initTheme } from './lib/useTheme';

initTheme();

createRoot(document.getElementById('root')).render(<App />);
