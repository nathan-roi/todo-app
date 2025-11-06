import { createRoot } from 'react-dom/client'
import {StrictMode} from "react";
import { Provider } from "./components/ui/provider"
import { ColorModeProvider } from "./components/ui/color-mode"
import App from './App.jsx'
import './style/index.css'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider>
        <ColorModeProvider>
            <App />
        </ColorModeProvider>
    </Provider>
  </StrictMode>
)
