import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MFE1App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MFE1App onMessage={function (msg: string): void {
      throw new Error('Function not implemented.' + msg)
    } } />
  </StrictMode>,
)
