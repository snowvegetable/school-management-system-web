import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link } from 'react-router';
import './BaseNavbar.css';
import React from 'react';

interface NavLinkType {
  to: string;
  title: string;
}

interface BaseNavbarProps {
  children?: React.ReactNode;
  navList?: NavLinkType[];
}

export default function BaseNavbar({ children, navList }: BaseNavbarProps) {
  return (
    <Navbar expand="lg" className="baseNavbar" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to={'/'}>
          學校管理系統
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {navList?.map((item) => (
              <Nav.Link as={Link} to={item.to} key={item.to}>
                {item.title}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>

        {children}
      </Container>
    </Navbar>
  );
}
