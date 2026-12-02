import * as ReactDOM from 'react-dom/client';
import React, { StrictMode } from 'react';
import { App } from "./App";
import "./styles.css";

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
