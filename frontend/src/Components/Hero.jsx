import React, { useEffect, useState } from "react";
import assets from "../assets/assets.js"



const Hero = ({ isLoggedin }) => {

    const username = localStorage.getItem("username");


    return (
        <section className=" text-white  py-10 px-6 flex flex-col items-center justify-center text-center text-outline">
            {/* Hero Text */}
            <>
                {isLoggedin && <h1 className="text-3xl font-bold  outline- text-blue-200 mb-10 ">Welcome! {username} .</h1>}
            </>

            <h1 className="text-4xl sm:text-5xl font-bold mb-4 ">
                A Place Where Taste Meets Tradition
            </h1>

            <p className="text-xl sm:text-xl max-w-2xl mb-8 text-gray-100  ">
                Thoughtfully prepared dishes, inspired by time-honoured recipes and served with quiet elegance.
            </p>
            {/* <img src={assets.logo} alt="logo" className="w-40 h-auto  " /> */}
            <p className="text-m sm:text-xl max-w-2xl mb-8 underline underline-offset-5 text-gray-100">Since 1998</p>

        </section>
    );
};

export default Hero;
