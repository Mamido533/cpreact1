import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";

const NavbarAlternative = () => {
  return (
    <Navbar expand="lg" variant="dark" style={{ backgroundColor: '#2c3e50' }}>
      <Container>
        <Navbar.Brand href="#home" style={{ fontWeight: 'bold', fontSize: '22px' }}>MyStore</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#products">Products</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarAlternative;