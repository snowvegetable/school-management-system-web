import { Outlet } from 'react-router';
import CustomNavbar from './components/CustomNavbar/CustomNavbar';

export default function App() {
  return (
    <div>
      <CustomNavbar roles="管理員" />
      <Outlet />
    </div>
  );
}
