import { createBrowserRouter } from 'react-router';
import Home from './pages/Home/Home';
import App from './App';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      {
        index: true,
        Component: Home,
      },
    ],
  },
]);
