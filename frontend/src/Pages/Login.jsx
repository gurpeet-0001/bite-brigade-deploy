import axios from 'axios';
import React, { useState } from 'react'
import { Link , useNavigate} from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify';

const Login = ({isLoggedin , setLoggedin}) => {
    const navigate = useNavigate();

    const[email , setEmail] = useState('');
    const[password, setPassword] = useState('');



    const handelSubmit = async (e)=>{
        e.preventDefault();
        try {
            const resss = await axios.post('https://bitebrigade-backend-vercel.vercel.app/login',{email, password}); //it is a promise , means it is sending request but will respond later and store response to const resss                             
            toast.success(resss.data.message);                                               //the response we recieve looks like { data : {message: "msg"} ,status : 200 , headers : {} etc.}
            setTimeout(()=>{                                                                 //so we write => ress.data.message
                navigate('/');
            },1500)
            localStorage.setItem('token',resss.data.jwtToken);
            localStorage.setItem('username',resss.data.name);
            localStorage.setItem('role', resss.data.role);
            setLoggedin(true);
        
        } catch (error) {
            toast.error(error.response.data.message);
        }
    }


    return (
        <div className="flex justify-center items-center min-h-[calc(100vh-135px)] ">
            <div className="bg-gray-100 p-8 rounded-2xl shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-semibold text-center mb-6">
                    Login to Account
                </h2>

                <form onSubmit={handelSubmit} className="space-y-4">
                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e)=>{setEmail(e.target.value)}}
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e)=>{setPassword(e.target.value)}}
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-all"
                    >
                        Login
                    </button>
                </form>

                <p className="text-center mt-4 text-sm text-gray-700">
                    
                </p>

                <p className="text-center text-sm text-gray-600 mt-4">
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-blue-600 hover:underline">
                        signup
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default Login
