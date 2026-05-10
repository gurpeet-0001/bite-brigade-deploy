import React, { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'

// components
import Navbar from './Components/Navbar.jsx'
import Footer from './Components/Footer.jsx'

//"id":"690e6392e633d0afc432ba8d","itemName":"Pizza","itemPrice":15,"itemImg":"https://images.unsplash.com/photo-1613564834361-9436948817d1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=743"

// pages
import Home from './Pages/Home.jsx'
import Orders from './Pages/Orders.jsx'
import Signup from './Pages/Signup.jsx'
import Login from './Pages/Login.jsx'
import Cart from './Pages/Cart.jsx'
import About from './Pages/About.jsx'

import { ToastContainer, toast } from 'react-toastify'
import Menu from './Pages/Menu.jsx'
import Admin from './Pages/Admin.jsx'
import Adminnew from './Pages/Adminnew.jsx'
import Contact from './Pages/Contact.jsx'
import Payment from './Pages/Payment.jsx'

const App = () => {
  const [cartItems, setCartItems] = useState([]);

  function addToCart(item) {
    const exsist = cartItems.find(x => x.id === item.id)
    if (exsist) {
      toast.error("already exist")
    } else {
      toast.success("added to cart")
      setCartItems(prev => [...prev, item])

    }
  }

  function removeFromCart(removeId) {
    setCartItems(prev => prev.filter(x => x.id !== removeId))
  }


  //code for logged in state
  const [isLoggedin, setLoggedin] = useState(!!localStorage.getItem('token'));

  return (
    <div className='bg-black'>
      <div className="bg-[url('https://wallpapers.com/images/hd/restaurant-background-ua09rq3u85yphzt4.jpg')]  bg-cover bg-center h-screen">
        <div className="bg-black/40  bg-cover bg-center h-screen flex flex-col justify-between">
          <Navbar isLoggedin={isLoggedin} setLoggedin={setLoggedin} />

          <Routes>
            <Route path='/' element={<Home isLoggedin={isLoggedin} />} />
            <Route path='/orders' element={<Orders />} />
            <Route path='/signup' element={<Signup />} />
            <Route path='/login' element={<Login  isLoggedin={isLoggedin} setLoggedin={setLoggedin}/>} />
            <Route path='/cart' element={<Cart items={cartItems} removeFromCart={removeFromCart} />}></Route>
            <Route path='/menu' element={<Menu isLoggedin={isLoggedin} addToCart={addToCart} />}></Route>
            <Route path='/about' element={<About />}></Route>
            <Route path='/contact' element={<Contact />}></Route>

            <Route path='/admin' element={<Admin />}></Route>
            <Route path='/adminnew' element={<Adminnew />}></Route>
            <Route path='/payment' element={<Payment/>}></Route>
          </Routes>

          <ToastContainer />
          <Footer />

        </div>


      </div>
    </div>

  )
}

export default App