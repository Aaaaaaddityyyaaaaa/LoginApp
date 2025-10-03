import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router"
import Header from "./componenets/Header"
import Home from "./pages/Home"
import Signin from "./pages/Signin"
import Signup from "./pages/Signup"
import Delete from "./pages/Delete"
import { action as loginAction } from "./pages/Signin"
import { action as signupAction } from "./pages/Signup"
import { action as deleteAction } from "./pages/Delete"
export default function App()
{
  const routes = createBrowserRouter(createRoutesFromElements(<>
  <Route path="/" element={<Header/>} >
    <Route index element={<Home/> }/>
    <Route path="/login" element={<Signin/>} action={loginAction}/>
    <Route path="/signup" element={<Signup/>} action={signupAction}/>
    <Route path="/delete" element={<Delete/>} action={deleteAction}/>
  </Route>
  </>
  ))
  return <RouterProvider router={routes}/>
  
}