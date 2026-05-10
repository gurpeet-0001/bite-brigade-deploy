import React from 'react'

const Cartitem = ({itemName, itemPrice, itemImg, removeItem}) => {

  
  return (
    <div className="flex items-center justify-between border-b py-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-15 bg-gray-200 rounded">
            <img src={itemImg} alt="imagehere" className='w-full h-full object-cover object-center transition-transform duration-300'/>
          </div>
          <div>
            <h3 className="font-medium">{itemName}</h3>
            <p className="text-sm text-gray-500">{itemPrice}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="ml-4 bg-red-500 px-2 text-white border rounded-md"  onClick={removeItem}>Remove</button>
        </div>
      </div>
      
  )
}

export default Cartitem