import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/globals.css'
import App from './App.tsx'
import { DesktopDeviceFrame } from './components/DesktopDeviceFrame'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DesktopDeviceFrame>
      <App />
    </DesktopDeviceFrame>
  </StrictMode>,
)
