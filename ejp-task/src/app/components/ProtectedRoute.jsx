// app/components/ProtectedRoute.jsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMyContext } from "@/app/context/MyContext";
import Link from "next/link";

const ProtectedRoute = ({ children}) => {
  const { user, loading } = useMyContext();
  const router = useRouter();

 if (loading) {
   return (
     <div className="flex justify-center items-center h-64">
       <span className="loading loading-spinner text-primary loading-lg"></span>
     </div>
   );
 } else if (user) {
   return children;
 } else {
   return router.push("/Auth/Login");
 }
   

}

export default ProtectedRoute;
