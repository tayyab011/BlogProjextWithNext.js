"use client"; 

import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import { createContext, useState, useContext, useEffect } from "react";
import { auth } from "../firebase/firebase.init";
import Swal from "sweetalert2";

const MyContext = createContext();

export function MyProvider({ children }) {
  const googleprovider = new GoogleAuthProvider();
  const [user,setUser]=useState(null)
  const [loading, setLoading] = useState(true);
/*   console.log("from auth",user) */
const registers = (email, password) => {
  setLoading(false);
  return createUserWithEmailAndPassword(auth, email, password);
};

const registerWithGoogle=()=>{
  
return signInWithPopup(auth, googleprovider);
}
 useEffect(() => {
   const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
 
       setUser(currentUser);
       const token = currentUser.accessToken;
       localStorage.setItem("token", token);
       setLoading(false);

   });
   return () => unsubscribe();
 }, []);

const loginUser = (email, password) => {
  setLoading(false);
  return signInWithEmailAndPassword(auth, email, password);
};
 const updateUser = (userprofile) => {
   return updateProfile(auth.currentUser, userprofile);
 };

 const logout = () => {
   return signOut(auth)
     .then(() =>{
      Swal.fire({
        position: "top-center",
        icon: "success",
        title: "user logout successfull",
        showConfirmButton: false,
        timer: 1500,
      });
       localStorage.removeItem("token");
     })
     .catch((err) => {
       alert(err.message);
     });
 };
 const data = {
   user,
   registerWithGoogle,
   registers,
   loginUser,
   updateUser,
   logout,
   setUser,
   loading,
 };

  return <MyContext.Provider value={data}>{children}</MyContext.Provider>;
}

// Custom hook
export function useMyContext() {
  return useContext(MyContext);
}
