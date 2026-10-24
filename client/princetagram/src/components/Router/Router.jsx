import App from '../../App'
import { createBrowserRouter } from 'react-router'
import Login from '../Login/Login'


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
        {path: "/", element: <Login />},
    ]
  }
])

export default router