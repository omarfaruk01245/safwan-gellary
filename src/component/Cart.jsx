import React from 'react'
import { Link } from 'react-router-dom'

function Cart({cart,setCart}) {

const removed =(id)=>{
  const newcart = cart.filter((f,i)=>
   i!==id
  )
  setCart(newcart)
}

  return (
<div >


{cart.length===0?(
  <div className='absolute top-40 px-50'>
    <h1 className='text-2xl font-bold  '>cart is empty</h1>
<Link to="/" ><button className="btn btn-primary m-10">conti.. Shoping</button></Link>
  </div>


):(
<>
  {cart.map((c,id)=>{

      return(
        <>
       <div className=''> 
     <div className="card card-side shadow-sm m-3 bg-amber-50 text-black w-[600px] top-14">
  <figure>
    <img className='object-cover h-[300px] w-[350px]'
      src={c.img}
      alt="Movie" />
  </figure>
  <div className="card-body">
     <p className='text-2xl'>{c.title}</p>
    <h2 className="card-title">{c.category}</h2>
   
    <div className="card-actions justify-end">
              <p className='text-2xl text-yellow-400'> ₹
{c.price}</p>
      <button
      onClick={()=>removed(id)}
      
      className="btn btn-primary">Remove</button>
    </div>
  </div>
</div>
    </div>
        </>
      )

    })}
</>

)}


  
    
    </div>
  )
}

export default Cart
