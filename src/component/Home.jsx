import React from 'react'



function Home({data,cart,setCart }) {

  const addToSubmit=( id,img, title,category,price)=>{
    const abj ={id,img,title, category,price}
    setCart([...cart, abj])
    console.log(cart)
  };

  return (
    
      
    <div className=' grid grid-cols-3 py-26 '>
      
     {data.map((p)=>{
      return(
        <>
        <div  className="card bg-amber-50 w-96 shadow-sm m-2 text-black  ">
  <figure>
    <img className='object-cover h-[250px] '
      src={p.img}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{p.category}</h2>
    <p>{p.title}</p>
    <div className="card-actions justify-end">
          <p className='text-2xl text-yellow-400'> ₹
{p.price}</p>
      <button 
      onClick={()=>addToSubmit(p.id,p.img,p.title, p.category,p.price)}

      className="btn btn-primary">add to cart</button>
  
    </div>
  </div>
</div>
        </>
      )
     })}
    </div>
    
  )
}

export default Home
