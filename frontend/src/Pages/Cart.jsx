import React from "react";
import Cartitem from "../Components/Cartitem.jsx";
import { ToastContainer, toast } from 'react-toastify'
import { useNavigate } from "react-router-dom";

const Cart = ({items , removeFromCart}) => {
  const nevigate = useNavigate();

  const removeItem = (removeId)=>{
    removeFromCart(removeId)
  }

  const checkoutHandle = ()=>{
    if(items == 0){
      toast.error("Cart Empty !")
    }
    else{
      nevigate('/payment')
    }
    
  }

  return (
    <div className="max-w-3xl mx-auto p-6 text-black rounded-sm bg-gray-100">
      <h2 className="text-2xl font-semibold mb-6">Your Cart</h2>
      <div>
        {items.map((e) => (
          <Cartitem key={e.id} itemName={e.itemName} itemPrice={e.itemPrice} itemImg={e.itemImg} removeItem={()=> removeItem(e.id)}/>
        ))}
      </div>

      {/* Checkout */}
      <button className="w-full mt-4 bg-black text-white py-3 rounded hover:opacity-90" onClick={checkoutHandle}>
        Checkout
      </button>
    </div>
  );
};

export default Cart;

