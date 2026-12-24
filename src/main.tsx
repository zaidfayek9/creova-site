import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './style.css';
import './hero.css';
import './site.css';

createRoot(document.getElementById('root')!).render(<App />);
