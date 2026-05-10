import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar({ isLoggedin, setLoggedin }) {
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState(
    localStorage.getItem('role') === "admin" ? "admin" : "user"
  );


  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    setLoggedin(false);
    setRole("user");
  }

  return (
    <nav className="flex flex-col items-center justify-center px-6 py-4 text-white">

      {/* TOP BAR */}
      <div className="flex w-full items-center justify-between md:justify-around">

        {/* Logo */}
        <div className="text-2xl font-extrabold">
          <Link to="/">BITE BRIGADE</Link>
        </div>

        {/* Auth buttons (desktop only) */}
        <div className="hidden md:flex ">
          {isLoggedin ? (
            <button
              onClick={handleLogout}
              className="border border-white px-4 py-1 font-bold rounded-sm hover:bg-white hover:text-black transition"
            >
              Logout
            </button>
          ) : (
            <div className=" md:flex gap-2">
              <Link
                to="/signup"
                className="border border-white px-4 py-1 font-bold rounded-sm hover:bg-white hover:text-black transition"
              >
                SignUp
              </Link>

              <Link
                to="/login"
                className="border border-white px-4 py-1 font-bold rounded-sm hover:bg-white hover:text-black transition"
              >
                Login
              </Link>
            </div>
          )}
        </div>



        {/* Hamburger (mobile only) */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>
      </div>

      {/* NAV LINKS */}
      <div
        className={`flex flex-col items-center gap-4 mt-4 md:mt-6 md:flex-row
        ${open ? "flex" : "hidden"} md:flex`}
      >
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "underline"
              : "underline underline-offset-8 hover:underline-offset-1"
          }
          onClick={() => setOpen(false)}
        >
          Home
        </NavLink>

        <NavLink
          to="/menu"
          className={({ isActive }) =>
            isActive
              ? "underline"
              : "underline underline-offset-8 hover:underline-offset-1"
          }
          onClick={() => setOpen(false)}
        >
          Menu
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive
              ? "underline"
              : "underline underline-offset-8 hover:underline-offset-1"
          }
          onClick={() => setOpen(false)}
        >
          About Us
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive
              ? "underline"
              : "underline underline-offset-8 hover:underline-offset-1"
          }
          onClick={() => setOpen(false)}
        >
          Contact Us
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) =>
            isActive
              ? "underline"
              : "underline underline-offset-8 hover:underline-offset-1"
          }
          onClick={() => setOpen(false)}
        >
          Cart
        </NavLink>

        {role === 'admin' && (
          <NavLink
            to="/adminnew"
            className={({ isActive }) =>
              isActive
                ? "underline"
                : "underline underline-offset-8 hover:underline-offset-1"
            }
            onClick={() => setOpen(false)}
          >
            Admin
          </NavLink>
        )}



        {/* Auth buttons (mobile only) */}


        <div className="flex gap-2 md:hidden">
          {isLoggedin ? (
            <button
              onClick={handleLogout}
              className="border border-white px-4 py-1 font-bold rounded-sm hover:bg-white hover:text-black transition"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/signup"
                className="border border-white px-4 py-1 font-bold rounded-sm hover:bg-white hover:text-black transition"
              >
                SignUp
              </Link>
              <Link
                to="/login"
                className="border border-white px-4 py-1 font-bold rounded-sm hover:bg-white hover:text-black transition"
              >
                Login
              </Link>
            </>
          )}


        </div>
      </div>
    </nav>
  );
}

export default Navbar;
