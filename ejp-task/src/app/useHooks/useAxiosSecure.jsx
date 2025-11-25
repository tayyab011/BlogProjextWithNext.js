"use client";

import axios from "axios";
import { useEffect } from "react";
import { useMyContext } from "../context/MyContext";

const axiosSecure = axios.create({
  baseURL: "https://ejp-task-server.vercel.app",
});
const useAxiosSecure = () => {
  /*  const navigate = useNavigate(); */
  const { user, logout } = useMyContext();
  /* console.log(user?.accessToken) */
  useEffect(() => {
    const requestInterceptor = axiosSecure.interceptors.request.use(
      (config) => {
        config.headers.authorization = `Bearer ${user?.accessToken||localStorage.getItem("token")}` 
        return config;
      }
    );
    const responseInterceptor = axiosSecure.interceptors.response.use(
      (res) => {
        return res;
      },
      (error) => {
        const statusCode = error.status;
        if (statusCode === 401 || statusCode === 403) {
          alert("forbidden user dectected");
          logout().then(() => {
            window.location.href = "/login";
          });
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axios.interceptors.request.eject(requestInterceptor);
      axios.interceptors.response.eject(responseInterceptor);
    };
  }, [logout, user]);
  return axiosSecure;
};

export default useAxiosSecure;
