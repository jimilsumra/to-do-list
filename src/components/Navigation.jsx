import React from 'react'
import { Container, Navbar, Nav,NavDropdown, NavItem } from 'react-bootstrap'

const Navigation = () => {
  return (
    <>
        <Navbar expand="lg" className="shadow" bg="dark" variant="dark" fixed="top" collapseOnSelect style={{width:'100%'}}>
            <Container>

            <Navbar.Brand href="/">To-do-List</Navbar.Brand>

            <Navbar.Toggle aria-controls="my-navbar"></Navbar.Toggle>
            <Navbar.Collapse id="my-navbar">
                <Nav  className='ms-auto mb-2 mb-lg-0'>
                    <NavItem>
                        <Nav.Link href="/">Home</Nav.Link>
                    </NavItem>
                    <NavItem>
                        <Nav.Link href="/services">Services</Nav.Link>
                    </NavItem>
                    <NavItem>
                        <Nav.Link href="/to-do-list">To-Do List</Nav.Link>
                    </NavItem>
                    <NavItem>
                        <Nav.Link href="/about-us">About Us</Nav.Link>
                    </NavItem>
                    <NavItem>
                        <Nav.Link href="/contact-us">Contact Us</Nav.Link>
                    </NavItem>
                    
                    <NavDropdown title="Products" id="my-navbar">
                        <NavDropdown.Item href="#">Product A</NavDropdown.Item>
                        <NavDropdown.Item href="#">Product B</NavDropdown.Item>
                        <NavDropdown.Item href="#">Product C</NavDropdown.Item>
                        <NavDropdown.Divider></NavDropdown.Divider>
                        <NavDropdown.Item href="#">All Products</NavDropdown.Item>
                    </NavDropdown>

                </Nav>
                
            </Navbar.Collapse>

            </Container>    
        </Navbar>
    
    </>
  )
}

export default Navigation