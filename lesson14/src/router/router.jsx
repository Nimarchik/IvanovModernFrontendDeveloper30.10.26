import { createHashRouter } from "react-router";
import App from "../App";
import Home from '../pages/Home/Home';
import About from "../pages/About/About";



const router = createHashRouter([{
  path: '/',
  element: <App />,
  children: [
    {
      index: true,
      element: <Home />,
    },
    {
      path: 'About',
      element: <About />,
    }
  ]
}])

export default router