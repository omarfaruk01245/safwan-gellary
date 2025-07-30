import React from 'react'
import { items } from '../data'

function Filter( {set}) {

   const filterHandle= (category)=>{
    const filter = items.filter((f)=>f.category===category)
    set(filter)
    console.log(filter)
   }
    
  return (
    <div className='flex justify-between bg-amber-50 absolute top-16 w-full'>
      <button onClick={()=>filterHandle("Tshirts")} className="btn btn-outline btn-primary">Tshirt</button>
      <button onClick={()=>filterHandle('jeans')} className="btn btn-outline btn-primary">jeans</button>
      <button onClick={()=>filterHandle("kurti")} className="btn btn-outline btn-primary">kurti</button>
      <button onClick={()=>filterHandle('sheos')} className="btn btn-outline btn-primary">sheos</button>
    </div>
  )
}

export default Filter
