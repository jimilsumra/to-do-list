import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import "bootstrap/dist/css/bootstrap.css"
import "bootstrap-icons/font/bootstrap-icons.css"
import Navigation from './components/Navigation'
import Home from './components/Home'
import AboutUs from './components/AboutUs'
import ContactUs from './components/ContactUs'
import Services from './components/Services'
import TodoList from './components/TodoList'



createRoot(document.getElementById('root')).render(
  <StrictMode>
     <Navigation/>
    <BrowserRouter>
     
      <Routes>
        
        <Route path="/" element={<Home/>} />
        <Route path='/about-us' element={<AboutUs/>} />
        <Route path='/contact-us' element={<ContactUs/>} />
        <Route path='/services' element={<Services/>} />
        <Route path='/to-do-list' element={<TodoList/>} />

      </Routes>
    </BrowserRouter>
  </StrictMode>
)
