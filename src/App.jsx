import './App.css'
import LandingPage from './pages/LandingPage'
import Products from './pages/Products'
import ViewProducts from './pages/ViewProducts'
import Pnf from './pages/Pnf'
import Footer from './components/Footer'
import Header from './components/Header'
import {Route, Routes } from 'react-router-dom'

function App() {
 

  return (
    <>
    <Header/>
    <Routes>
      <Route path='' element={<LandingPage/>}/>
       <Route path='/products' element={<Products/>}/>
        <Route path='/viewproducts/:id' element={<ViewProducts/>}/>
         <Route path='*' element={<Pnf/>}/>
    </Routes>
<Footer/>
</>
  )
}

export default App