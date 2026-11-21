import './CustomNavbar.css';
import BaseNavbar from '../BaseNavbar/BaseNavbar';

export default function CustomNavbar() {
  return (
    <BaseNavbar
      navList={[
        {
          to: '/admin',
          title: '管理員',
        },
      ]}
    />
  );
}
