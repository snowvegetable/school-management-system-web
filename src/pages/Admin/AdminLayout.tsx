import { Outlet } from 'react-router';
import LoggedNavbar from '../../components/Navbar/LoggedNavbar/LoggedNavbar';
import './AdminLayout.css';

export default function AdminLayout() {
  return (
    <div>
      <LoggedNavbar />
      <Outlet />
    </div>
  );
}
