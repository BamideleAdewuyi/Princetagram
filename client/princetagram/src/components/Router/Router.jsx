import App from '../../App'
import { createBrowserRouter } from 'react-router'
import Login from '../Login/Login'
import CreateAccount from '../CreateAccount/CreateAccount'


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
        {path: "/", element: <Login />},
        {path: "/createAccount", element: <CreateAccount />},
    ]
  }
])

export default router