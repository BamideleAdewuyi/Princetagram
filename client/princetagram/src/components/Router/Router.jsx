import App from '../../App'
import { createBrowserRouter } from 'react-router'
import Login from '../Login/Login'
import CreateAccount from '../CreateAccount/CreateAccount'
import Homepage from '../Homepage/Homepage'
import Profile from '../Profile/Profile'
import FindFriends from '../FindFriends/FindFriends'
import Friends from '../Friends/Friends'
import Post from '../Post/Post'


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
        {path: "/", element: <Login />},
        {path: "/createAccount", element: <CreateAccount />},
        {path: "/home", element: <Homepage />},
        {path: "/profile/:userId", element: <Profile />},
        {path: "/findFriends", element: <FindFriends />},
        {path: "/friends", element: <Friends />},
        {path: "/post/:postId", element: <Post />},
    ]
  }
])

export default router