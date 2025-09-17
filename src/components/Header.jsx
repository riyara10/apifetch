import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { IoIosHeart } from "react-icons/io";
import { IoMdCart } from "react-icons/io";
function Header() {
  return (
    <div>
      <Navbar expand="lg" className="bg-dark">
      <Container>
        <Navbar.Brand href="#home" className="text-light m-3">E-Cart</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            <Nav.Link href="#home"  className="text-light">Home</Nav.Link>
            <Nav.Link href="#link" className="text-light">About</Nav.Link>
                <Nav.Link href="#link" className="text-light">Services</Nav.Link>
                    <Nav.Link href="#link" className="text-light">Contact Us</Nav.Link>
          </Nav>
          <Nav className="text-light me-3">
        <IoIosHeart className="fs-2"/>
          </Nav>
           <Nav className="text-light">
            <IoMdCart className="fs-2" />
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default Header
