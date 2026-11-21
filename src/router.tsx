import { createBrowserRouter } from 'react-router';
import Home from './pages/Home/Home';
import App from './App';
import routerGuardLoader from './components/Loader/routerGuardLoader';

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
            element: <h1>admin</h1>,
          },
        ],
      },
    ],
  },
]);
