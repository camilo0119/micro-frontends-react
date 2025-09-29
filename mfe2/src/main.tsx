import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MFE2App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MFE2App fromShell={''} />
  </StrictMode>,
)
