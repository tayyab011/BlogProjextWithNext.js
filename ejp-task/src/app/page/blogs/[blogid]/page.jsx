"use client";

import ProtectedRoute from "@/app/components/ProtectedRoute";
import useAxiosSecure from "@/app/useHooks/useAxiosSecure";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const Page = () => {
  const params = useParams();
  const { blogid } = params;
  const axiosSecure = useAxiosSecure();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosSecure
      .get("/allblogs")
      .then((res) => {
        const filtered = res.data.find((b) => b._id === blogid);
        setBlog(filtered || null);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [axiosSecure, blogid]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner text-primary loading-lg"></span>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2 text-red-500">
            Blog Not Found
          </h2>
          <p className="text-gray-500">
            Please check back later or try another blog.
          </p>
        </div>
      </div>
    );
  }

  // Category badge colors
  const categoryColors = {
    travel: "bg-teal-600 text-white",
    business: "bg-indigo-600 text-white",
    marketing: "bg-rose-600 text-white",
    tech: "bg-sky-600 text-white",
    health: "bg-emerald-600 text-white",
    finance: "bg-yellow-600 text-black",
    tutorials: "bg-cyan-600 text-black",
  };
  const badgeClass =
    categoryColors[blog.category?.toLowerCase()] || "bg-gray-800 text-white";

  return (
    <ProtectedRoute>
      <div className="w-11/12 max-w-4xl mx-auto py-10">
        <h1 className="text-3xl font-bold mb-2">{blog.title}</h1>
        <p className="text-sm text-gray-500 mb-6">Blog ID: {blog._id}</p>

        {blog.blogPhoto && (
          <div className="relative mb-6">
            <img
              src={blog.blogPhoto}
              alt={blog.title}
              className="w-full h-64 sm:h-80 object-cover rounded-lg"
            />
            <span
              className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs sm:text-sm font-medium shadow-md ${badgeClass}`}
            >
              {blog.category}
            </span>
          </div>
        )}

        <div className="p-6 bg-base-200 rounded-lg shadow">
          <p className="text-gray-700 mb-4 italic">{blog.shortDesc}</p>
          <p className="text-gray-800 leading-relaxed">{blog.fullDesc}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-500">
            <span>Category: {blog.category}</span>
            <span>Author: {blog.email}</span>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default Page;
