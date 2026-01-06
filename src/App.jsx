import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import Contact from './pages/Contact'
import {Route, createBrowserRouter, createRoutesFromElements, Outlet, RouterProvider} from 'react-router-dom'
import About from './pages/About'
import RootLayout from './layout/RootLayout'

const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<RootLayout/>}>
          <Route index element={<Home/>}/>
          <Route path='products' element={<Products/>}/>
          <Route path='about' element={<About/>}/>
          <Route path='contact' element={<Contact/>}/>
      </Route>
    )
  )

//   return (
//     // <RouterProvider router={router}/>
//     // <div>
//     //   <Navbar/>
//     //   <Outlet/>
//     //   {/* <div className='container'> */}
//     //   {/* <div> */}
//     //     {/* <Routes> */}
//     //       {/* <Route path='/' element={<Home/>}/>
//     //       <Route path='/products' element={<Products/>}/>
//     //       <Route path='/about' element={<About/>}/>
//     //       <Route path='/contact' element={<Contact/>}/> */}
//     //     {/* </Routes> */}
//     //   {/* </div> */}
//     // </div>
//   )
}

export default App