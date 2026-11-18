import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap';
import { Link } from 'react-router';
import './CustomNavbar.css';
import LogoutModal from './components/LogoutModal';
import { useState } from 'react';

interface CustomNavbarProps {
  roles: string;
}

export default function CustomNavbar({ roles }: CustomNavbarProps) {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <Navbar expand="lg" className="customNavbar" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to={'/'}>
          學校管理系統
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to={'/aaa'}>
              首頁
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>

        <NavDropdown title={roles}>
          <NavDropdown.Item href="/profile">個人資料</NavDropdown.Item>
          <NavDropdown.Item onClick={handleShow}>登出</NavDropdown.Item>
        </NavDropdown>
      </Container>

      <LogoutModal show={show} handleClose={handleClose} />
    </Navbar>
  );
}
