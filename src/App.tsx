import { Outlet } from 'react-router';
import CustomNavbar from './components/CustomNavbar/CustomNavbar';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ToastContainer } from 'react-toastify';
import { Bounce } from 'react-toastify/unstyled';

export default function App() {
  return (
    <div>
      <CustomNavbar roles="管理員" />
      <Outlet />
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <ReactQueryDevtools initialIsOpen={false} />
    </div>
  );
}
