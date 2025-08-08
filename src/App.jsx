import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom"
import Home from "./pages/Home"
import Product from "./pages/Product"
import { RouterProvider } from "react-router"
import RootLayout from "./components/RootLayout"
let router = createBrowserRouter(createRoutesFromElements(
  <Route element={<RootLayout/>}>
    <Route index element={<Home/>}></Route>
    <Route path="/product" element={<Product/>}></Route>
  </Route>
))

function App() {
  return (
    <>
    <RouterProvider router={router}/>
 
    </>
  )
}

export default App
