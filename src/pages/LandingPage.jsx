import React from 'react'
import { Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <div>
      <div 
        className="d-flex justify-content-center align-items-center" 
        style={{
          backgroundImage: "url('https://cdn.pixabay.com/photo/2018/03/11/18/49/online-3217733_1280.jpg')",
          width: '100%',
          height: '88vh',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          backgroundSize: 'cover',
          flexDirection: 'column',
          paddingTop: '700px' 
        }}
      >
        <Link to="/products">
          <Button className="bg-dark text-light px-4 py-2 fs-5 rounded-3 shadow">
            View Our Products
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default LandingPage
