"use client";
import ProtectedRoute from "@/app/components/ProtectedRoute";
import { useMyContext } from "@/app/context/MyContext";
import useAxiosSecure from "@/app/useHooks/useAxiosSecure";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";

const page = () => {
    const { user } = useMyContext();
  const useaxiossecure = useAxiosSecure();
  const [myBlogs, setMyblogs] = useState([]);
  useEffect(() => {
    useaxiossecure.get(`/blogsByUser?email=${user?.email}`).then((res) => {
      setMyblogs(res.data);
    });
  }, [useaxiossecure, user]);
 const deleteHandler=(id)=>{
Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!",
}).then((result) => {
  if (result.isConfirmed) {
    useaxiossecure.delete(`/blogsByUser/${id}`).then(res=>{
 setMyblogs((prev) => prev.filter((blog) => blog._id !== id));
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
    })
    
  }
});
 }
  return (
    <ProtectedRoute>
      <div className="w-full max-w-7xl mx-auto py-10 min-h-screen">
        <h1 className="text-3xl font-bold mb-8 text-center">All Blogs</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {myBlogs.map((blog, i) => (
            <div
              key={blog._id}
              className="card w-full bg-base-200 shadow-lg rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300"
            >
              {/* IMAGE AT TOP */}
              {blog.blogPhoto && (
                <img
                  src={blog.blogPhoto}
                  alt={blog.title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="card-body">
                <h2 className="card-title">{blog?.title}</h2>
                <p>{blog?.shortDesc}</p>
                <div className="card-actions flex justify-between mt-4">
                  <Link
                    href={`/page/blogs/${blog._id}`}
                    className="btn btn-primary btn-sm "
                  >
                    Read More
                  </Link>
                  <a
                    onClick={() => deleteHandler(blog._id)}
                    className="btn btn-primary btn-sm"
                  >
                    Delete
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default page;
