import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './styles/pocket.css';
import './styles/working-table.css';
import './styles/table-interactions.css';
import './styles/project-exhibits.css';
import './styles/identity.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
