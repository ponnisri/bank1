import React from "react";
import { Link } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Navbars() {
return (
<Navbar bg="dark" variant="dark" expand="lg">
<Container>
<Navbar.Brand href="#">Home</Navbar.Brand>

<Navbar.Toggle aria-controls="basic-navbar-nav" />

<Navbar.Collapse id="basic-navbar-nav">
<Nav className="me-auto">

<Nav.Link as={Link} to="/create">
Create Account
</Nav.Link>

<Nav.Link as={Link} to="/deposit">
Deposit
</Nav.Link>




<Nav.Link as={Link} to="/withdraw">
Withdraw
</Nav.Link>

<Nav.Link as={Link} to="/alldata">
All Data
</Nav.Link>
</Nav>
</Navbar.Collapse>
</Container>
</Navbar>
);
}


