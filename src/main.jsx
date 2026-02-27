
import { Buffer } from "buffer";
window.Buffer = Buffer;
window.global = window; // ✅ Polyfill global


import 'react-toastify/dist/ReactToastify.css';

import { Toaster } from "react-hot-toast";

<Toaster position="top-right" />
import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import './index.css';
import App from './App.jsx';
import './awsConfig';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);