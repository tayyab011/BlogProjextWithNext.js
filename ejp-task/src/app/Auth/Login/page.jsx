"use client";
import { useMyContext } from "@/app/context/MyContext";
import { auth } from "@/app/firebase/firebase.init";
import useAxiosSecure from "@/app/useHooks/useAxiosSecure";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

const page = () => {
  const useaxiosSecure = useAxiosSecure();
  const router=useRouter()
  const { loginUser, registerWithGoogle, setUser } = useMyContext(); 
  const loginhandler = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
   /*  console.log(email, password); */
    loginUser(email, password).then((res)=>{
      alert("user login successfull")
     router.push("/");
      
    })
  };


   const googleLogin = async (e) => {
     e.preventDefault();

     await registerWithGoogle()
       .then((result) => {
         const userData = {
           displayName: result.user.displayName,
           email: result.user.email,
           photoURL: result.user.photoURL,
         };
         useaxiosSecure
           .post("/users", userData)
           .then((res) => {
             console.log("after added in mongodb", res);
                setUser({ ...auth.currentUser });
              router.push("/");
           })
           .catch((err) => console.log("after added in mongodb", err));
       })
       .catch((err) => console.log(err));
     /*  console.log(result.user); */
   };
  return (
    <div className="w-11/12 mx-auto flex justify-center items-center min-h-screen">
      <form
        onSubmit={loginhandler}
        className="fieldset bg-base-200 border-base-300 rounded-box w-xs md:w-1/3 border p-4"
      >
        <legend className="fieldset-legend">Login</legend>

        <label className="label">Email</label>
        <input
          type="email"
          name="email"
          className="input"
          placeholder="Email"
        />

        <label className="label">Password</label>
        <input
          type="password"
          name="password"
          className="input"
          placeholder="Password"
        />
        <p>
          dont have an account? <Link href="/Auth/Register">Register Now</Link>
        </p>
        <button type="submit" className="btn btn-neutral mt-4">
          Login
        </button>
        <div className="divider">OR</div>
        <button
          type="button"
          onClick={googleLogin}
          className="btn bg-white text-black border-[#e5e5e5]"
        >
          <svg
            aria-label="Google logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path
                fill="#34a853"
                d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
              ></path>
              <path
                fill="#4285f4"
                d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
              ></path>
              <path
                fill="#fbbc02"
                d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
              ></path>
              <path
                fill="#ea4335"
                d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
              ></path>
            </g>
          </svg>
          Login with Google
        </button>
      </form>
    </div>
  );
};

export default page;
