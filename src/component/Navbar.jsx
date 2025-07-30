import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { items } from '../data'
import { MdOutlineShoppingCart } from "react-icons/md";

function Navbar({setData,cart}) {

const [search, setSearch] = useState('')

const handleSubmit=()=>{
  const fill = items.filter((f)=>f.category.toLowerCase().includes(search.toLowerCase()))
  
  setData(fill)
  setSearch("")
}


  return (
    <div>
      <div className='bg-amber-300 flex text-black fixed w-full z-10 top-0'>
        <p className='text-3xl font-bold  p-3'>Zshope</p>
        <ul className='flex absolute right-3 gap-20 py-4'>
       <Link to="/"><li  className='font-semibold'>Home</li> </Link>    
         <Link to="/cart"> <li className='font-semibold'><MdOutlineShoppingCart className='size-8' />
         
          </li></Link> 
           <div className="badge badge-primary badge-xs absolute right-1 top-1">{cart.length}</div>
        </ul>
        <div>
            <input 
             value={search}
            onChange={(e)=>setSearch(e.target.value)}
            className= 'text-black bg-amber-50 font-medium p-1 absolute py-2 mx-10 my-3 w-[300px]' type="text" placeholder='search items' />
            <button
            onClick={handleSubmit}
            className="btn btn-secondary absolute left-[480px] my-3 ">Search</button>
        </div>
        
      </div>
    </div>
  )
}

export default Navbar
