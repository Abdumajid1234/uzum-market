import React from 'react'
import Navbar from './components/Navbar'
import Home from "./components/Home";
import Products from './components/Products';
import Footer from './components/Footer';

const App = () => {
  return (
    <div>
      <Navbar/>

      {<Home/>}

      <Products/>

      {<Footer/>}

    </div>
  )
}

export default App