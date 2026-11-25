import { createBrowserRouter } from 'react-router';
import Home from './pages/Home/Home';
import App from './App';
import routerGuardLoader from './components/Loader/routerGuardLoader';
import AdminLayout from './pages/Admin/AdminLayout';
import Admin from './pages/Admin/Admin';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        loader: routerGuardLoader,
        children: [
          {
            path: 'admin',
            Component: AdminLayout,
            children: [
              {
                index: true,
                Component: Admin,
              },
            ],
          },
        ],
      },
    ],
  },
]);
