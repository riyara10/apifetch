import React from 'react'
import { Link } from 'react-router-dom'

function Cards({ products }) {
  console.log(products);

  return (
    <div 
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '40px',       
        padding: '30px'
      }}
    >
      {products.map(item => (
        <Link 
          key={item.id} 
          to={`/viewproducts/${item.id}`} 
          style={{ textDecoration: 'none' }}
        >
          <div 
            className="card shadow-lg border-0" 
            style={{ 
              height: '300px',       
              borderRadius: '0px', 
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <img 
              src={item.thumbnail} 
              alt={item.title} 
              style={{ 
                width: '100%', 
                height: '75%',        
                objectFit: 'contain',  
               
              }} 
            />
            <div className="text-center p-3" style={{ height: '25%' }}>
              <h5 className="fw-bold m-0">{item.title}</h5> 
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default Cards
