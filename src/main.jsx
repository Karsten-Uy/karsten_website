import React from 'react';
import ReactDOM from 'react-dom/client';
import { LazyMotion, domAnimation } from 'framer-motion';
import App from './App.jsx';
import '@fontsource/vt323';
import '@fontsource/departure-mono';
import './index.css';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Components use the lightweight `m` element; LazyMotion supplies only the
        features the site needs (animate, exit, hover/tap). `strict` errors if a
        full `motion` component sneaks back in and re-bloats the bundle. */}
    <LazyMotion features={domAnimation} strict>
      <App />
    </LazyMotion>
  </React.StrictMode>,
);