import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './Components/Login'
import Register from './Components/Register'
import Nav from './Components/Nav'
import { Outlet } from 'react-router-dom'
import ProductForm from './Components/Productform'
function App() {

  return (
    <>
      <ProductForm></ProductForm>
      <Outlet></Outlet>
    </>
  )
}

export default App
