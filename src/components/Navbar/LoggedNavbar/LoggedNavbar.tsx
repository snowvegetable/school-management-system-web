import { NavDropdown } from 'react-bootstrap';
import BaseNavbar from '../BaseNavbar/BaseNavbar';
import { useState } from 'react';
import LogoutModal from './components/LogoutModal';
import { useUserData } from '../../../api/auth';

export default function LoggedNavbar() {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const { data } = useUserData();

  return (
    <BaseNavbar>
      <NavDropdown title={data?.user.roles}>
        <NavDropdown.Item href="/profile">個人資料</NavDropdown.Item>
        <NavDropdown.Item onClick={handleShow}>登出</NavDropdown.Item>
      </NavDropdown>
      <LogoutModal show={show} handleClose={handleClose} />
    </BaseNavbar>
  );
}
