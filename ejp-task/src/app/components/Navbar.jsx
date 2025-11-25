
"use client";
import Link from "next/link";
import { useMyContext } from "../context/MyContext";
import { usePathname } from "next/navigation";


const Navbar = () => {
  const {user,logout}=useMyContext(); 
   const pathname = usePathname();

   const isActive = (path) => {
     return pathname === path;
   };
 /*  console.log("from nav",user) */
    const link = (
      <>
        <Link
          href="/"
          className={isActive("/") ? "text-primary font-bold" : ""}
        >
          Homes
        </Link>
        <Link
          href="/page/blogs"
          className={isActive("/page/blogs") ? "text-primary font-bold" : ""}
        >
          All Blogs
        </Link>
        {user && (
          <>
            <Link
              href="/page/addBlogs"
              className={
                isActive("/page/addBlogs") ? "text-primary font-bold" : ""
              }
            >
              Add Blogs
            </Link>
            <Link
              href="/page/manageblogs"
              className={
                isActive("/page/manageblogs") ? "text-primary font-bold" : ""
              }
            >
              Manage Blogs
            </Link>
          </>
        )}
      </>
    );
    return (
      <div>
        <div className="navbar bg-base-100 shadow-sm">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                {link}
              </ul>
            </div>
            <Link href={"/"} className="btn btn-ghost text-xl">
              <img
                className="w-8 h-8 rounded-full"
                src="https://img.freepik.com/premium-vector/word-concept-color-geometric-shapes-blog_205544-12899.jpg?semt=ais_hybrid&w=740&q=80"
                alt=""
              />
            </Link>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1 gap-4">{link}</ul>
          </div>
          <div className="navbar-end gap-3">
            {user ? (
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle avatar"
                >
                  <div className="w-10 rounded-full">
                    <img
                      alt="Tailwind CSS Navbar component"
                      src={user?.photoURL}
                    />
                  </div>
                </div>
                <ul
                  tabIndex="-1"
                  className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
                >
                  <li className="pl-2 font-bold">{user?.displayName}</li>
                  <li>
                    <a onClick={logout}>Logout</a>
                  </li>
                </ul>
              </div>
            ) : (
              <>
                <Link href="/Auth/Login" className="btn">
                  Login
                </Link>
                <Link href="/Auth/Register" className="btn">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    );
};

export default Navbar;