import React from "react";
import { toast , ToastContainer } from "react-toastify";

// Simple, accessible Card component using Tailwind CSS
// Props:
// - imageSrc: string (url of the image)
// - title: string
// - description: string
// - alt: string (alt text for image)
// - href: string (optional link for the card)
// - className: string (optional extra classes)

export default function Card({
  imageSrc,
  title,
  description,
  alt = "card image",
  href = null,
  className = "",
  price,
  addToCart,
  products
}) {
  const Wrapper = href ? "a" : "div";

  function  handleClick() {
    addToCart({ id: products._id, itemName: title, itemPrice: price , itemImg : imageSrc})
  }

  return (
    <Wrapper href={href || undefined} className={`shadow-red-900 shadow-xl group  block w-[300px] h-[400px] rounded-2xl overflow-hidden transition-transform transform hover:-translate-y-1 focus-within:-translate-y-1 ${className}`} aria-label={title}>
      <div className="relative w-full h-48   bg-gray-900">
        <img
          src={imageSrc}
          alt={alt}
          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>




      <div className="p-4 h-[210px] bg-gray-100  flex flex-col justify-between">
        <h3 className="text-lg font-semibold line-clamp-2">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600 line-clamp-3">{description}</p>
        <div className="flex justify-between">

          <p>${price}</p> 

          <button onClick={handleClick} className=" px-1 rounded-sm cursor-pointer bg-red-700 hover:bg-red-900 text-white ">ADD</button>
          

        </div>

      </div>


    </Wrapper>
  );
}
