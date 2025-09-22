import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MyButton } from './first-steps/FirstStepsApp'
import './index.css'
import { PersonalImageApp } from './first-steps/PersonalImageApp'
import { ButtonsPersonal } from './first-steps/PersonlaButtons'
import { ArrayProductsApp } from './first-steps/ArrayProductsApp'
import { TableProductsApp } from './first-steps/TableProductsApp'
import { UseStateApp } from './first-steps/UseStateApp'
import { ProptsExampleApp } from './first-steps/PropsExampleApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <h1>Bienvienido a react</h1>
    <ProptsExampleApp />
  </StrictMode>,
)
