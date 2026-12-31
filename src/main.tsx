import React from 'react'
import {createRoot} from 'react-dom/client'
import App from './App'
import './tailwind.css'
import './styles.css'
import './app-extra.css'
import './studio.css'
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>)
if(import.meta.env.PROD && 'serviceWorker' in navigator){
  window.addEventListener('load',()=>navigator.serviceWorker.register(new URL('./sw.js',document.baseURI)).catch(e=>console.warn('Atelier: no fue posible activar el modo sin conexión',e)))
}
