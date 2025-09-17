import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

function ViewProducts() {
  const { id } = useParams()
  const baseUrl = `https://dummyjson.com/products/${id}`
  const [item, setItem] = useState({})

  const viewProductFetch = async () => {
    try {
      const response = await fetch(baseUrl)
      const data = await response.json()
      setItem(data)
    } catch (err) {
      console.log("Error: " + err)
    }
  }

  useEffect(() => { viewProductFetch() }, [])

  return (
    <div 
      className="d-flex justify-content-center align-items-center" 
      style={{ minHeight: '90vh', padding: '40px' }}
    >
      <div 
        className="d-flex align-items-start" 
        style={{ maxWidth: '1000px', width: '100%' }}
      >
        {/* Left Side: Image */}
        <div style={{ flex: '1' }} className="d-flex justify-content-center align-items-center">
          <img 
            src={item.thumbnail} 
            alt={item.title} 
            style={{ width: '100%', maxWidth: '400px', objectFit: 'contain' }} 
          />
        </div>

        {/* Right Side: Details */}
        <div style={{ flex: '1', padding: '30px' }}>
          <h2 className="fw-bold">{item.title}</h2>
          <p className="text-muted">{item.description}</p>
          <h3 className="text-dark mb-4">${item.price}</h3>

          <div className="d-flex gap-3">
            <button 
              style={{
                backgroundColor: 'black',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
             Add to Wishlist
            </button>
            <button 
              style={{
                backgroundColor: 'black',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewProducts
