import React, { useState } from 'react'
import Navbar from './component/Navbar'
import { BrowserRouter as Router, Routes, Route }  from 'react-router-dom'
import Home from './component/Home'
import Cart from './component/Cart'
import { items } from './data'
import Filter from './component/Filter'

function App() { 

const [data, setData] =useState(items)
const [cart, setCart] = useState([])
  return (
    <div>

    
     <Router>
     <Navbar  setData={setData} cart={cart}/>
     <Filter set={setData}/>
      <Routes>
        <Route path='/' element={<Home data={data} cart={cart} setCart={setCart}/>} />
         <Route path='/cart' element={<Cart cart={cart} setCart={setCart} />} />
      </Routes>
     </Router>
    </div>
  )
}

export default App
