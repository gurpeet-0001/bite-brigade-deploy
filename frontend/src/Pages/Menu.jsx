import React, { useEffect, useState } from 'react'
import axios from 'axios'
import assets from '../assets/assets.js' //js file
import Card from '../Components/Card'
import { Link } from 'react-router-dom'


const Menu = ({ addToCart, isLoggedin }) => {
  const [products, setProducts] = useState([]);

  async function fetch() {
    const url = 'https://bitebrigade-backend-vercel.vercel.app/fooditem'
    const res = await axios.get(url, {
      headers: {
        'Authorization': localStorage.getItem('token')
      }
    });
    setProducts(res.data);
  }

  useEffect(() => {
    try {
      fetch();
    } catch (error) {
      console.log('err is : ' + error)
    }

  }, [])

  return (
    <>
      {
        isLoggedin ? (
          <div className='mx-30 p-20 flex flex-wrap gap-10 rounded-2xl justify-center bg-white/50 ' >
            {
              products.map((products) => (
                <Card key={products._id}
                  title={products.item}
                  imageSrc={products.img_link}
                  description={products.description}
                  price={products.price}
                  addToCart={addToCart}
                  products={products}>
                </Card>
              ))
            }
          </div >
        ) : (
          <div className='mx-30 p-20 flex flex-wrap gap-10 rounded-2xl justify-center bg-white/50 '>
            <h2>Please Login Or Signup First to see the MENU</h2>
            <Link
              to="/signup"
              className="border border-white px-4 py-1 font-bold rounded-sm hover:bg-white hover:text-black transition"
            >
              SignUp
            </Link>
          </div>
        )}


    </>
  )
}

export default Menu
