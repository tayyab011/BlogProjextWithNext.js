"use client";
import Link from "next/link";
import { useMyContext } from "@/app/context/MyContext";
import { useState } from "react";
import { auth } from "@/app/firebase/firebase.init";
import axios from "axios";
import useAxiosSecure from "@/app/useHooks/useAxiosSecure";
import { useRouter } from "next/navigation";

const page = () => {
  const router = useRouter();
  const axiosSecure = useAxiosSecure();

  const [err, seterr] = useState("");
  const [errpass, seterrpass] = useState("");

  const { registerWithGoogle, registers, updateUser, setUser  } =
    useMyContext();

  const hndlreg = async (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const photo = e.target.photo.files[0];
    const email = e.target.email.value;
    const password = e.target.password.value;

    // Email validation
    const regexEmail = /^[a-z0-9._%+-]+@gmail\.com$/;
    if (!email) {
      seterr("enter your email");
      return;
    }
    if (!regexEmail.test(email)) {
      seterr("invalid email");
      return;
    }
    seterr("");

    // Password validation
    const hasUppercase = /[A-Z]/;
    const hasLowercase = /[a-z]/;
    const minLength = /.{6,}/;

    if (!password) {
      seterrpass("enter your password");
      return;
    }
    if (!minLength.test(password)) {
      seterrpass("Password must be at least 6 characters long.");
      return;
    }
    if (!hasLowercase.test(password)) {
      seterrpass("Password must contain one lowercase letter.");
      return;
    }
    if (!hasUppercase.test(password)) {
      seterrpass("Password must contain one uppercase letter.");
      return;
    }
    seterrpass("");

    try {
      // Firebase register
      const result = await registers(email, password);
      

      // Upload photo
      const formData = new FormData();
      formData.append("image", photo);

      const upload = await axios.post(
        "https://api.imgbb.com/1/upload?key=9b2c1767772c055fb77f5c2ffb1ba293",
        formData
      );

      const photoURL = upload.data.data.url;

      // Update Firebase profile
      await updateUser({ displayName: name, photoURL });

      setUser({ ...auth.currentUser });

      // Save in MongoDB
      const userData = {
        displayName: name,
        email,
        photoURL,
      };

      await axiosSecure.post("/users", userData);

      alert("user registration successful");

      router.push("/");
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        alert("email exist");
      }
      console.log(error);
    }
  };

  const googleLogin = async (e) => {
    e.preventDefault();

    try {
      const result = await registerWithGoogle();

      const userData = {
        displayName: result.user.displayName,
        email: result.user.email,
        photoURL: result.user.photoURL,
      };

      await axiosSecure.post("/users", userData);

      router.push("/");
    } catch (err) {
      console.log(err);
    }
  };
/* if (loading) {
  return (
    <div className="flex justify-center items-center h-64">
      <span className="loading loading-spinner text-primary loading-lg"></span>
    </div>
  );
}else{ */
  return (
    <div className="w-11/12 mx-auto flex justify-center items-center min-h-screen">
      <form
        onSubmit={hndlreg}
        className="fieldset bg-base-200 border-base-300 rounded-box w-xs md:w-1/3 border p-4"
      >
        <legend className="fieldset-legend">Register</legend>

        <label className="label">Name</label>
        <input type="text" name="name" className="input" placeholder="name" />

        <label className="label">Photo</label>
        <input type="file" name="photo" className="input cursor-pointer" />

        <label className="label">Email</label>
        <input
          type="email"
          name="email"
          className="input"
          placeholder="Email"
        />
        {err && <p className="text-red-600 font-bold py-1">{err}</p>}

        <label className="label">Password</label>
        <input
          type="password"
          name="password"
          className="input"
          placeholder="Password"
        />
        {errpass && <p className="text-red-600 font-bold py-1">{errpass}</p>}

        <p className="mt-2">
          Have an account? <Link href="/Auth/Login">Login Now</Link>
        </p>

        <button type="submit" className="btn btn-neutral mt-4">
          Register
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
/* } */
};

export default page;
