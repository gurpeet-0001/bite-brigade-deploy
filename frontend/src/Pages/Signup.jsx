import axios from 'axios';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handelSubmit = async (e) => {
        e.preventDefault();
        try {
            const resss = await axios.post('https://bitebrigade-backend-vercel.vercel.app/signup', { name, email, password })
            console.log('data posted');
            navigate('/login');
            toast.success(resss.data.message);

        } catch (error) {
            toast.error(error.response.data.message);
        }

    }
    return (
        <div className="flex justify-center items-center min-h-[calc(100vh-135px)]  ">
            <div className="bg-gray-100 p-8 rounded-2xl shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-semibold text-center mb-6">
                    Create an Account
                </h2>

                <form onSubmit={handelSubmit} className="space-y-4">
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => { setName(e.target.value) }}
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => { setEmail(e.target.value) }}
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => { setPassword(e.target.value) }}
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-all"
                    >
                        Sign Up
                    </button>

                </form>

                <p className="text-center mt-4 text-sm text-gray-700">
                </p>

                <p className="text-center text-sm text-gray-600 mt-4">
                    Already have an account?{' '}
                    <Link to="/login" className="text-blue-600 hover:underline">
                        Log in
                    </Link>
                </p>
            </div>
        </div>
    )
};

export default Signup;
