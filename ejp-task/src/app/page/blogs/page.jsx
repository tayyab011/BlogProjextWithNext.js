"use client";
import useAxiosSecure from "@/app/useHooks/useAxiosSecure";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const page = () => {
  const useaxiossecure = useAxiosSecure();
  const [blogs, setBlog] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    useaxiossecure
      .get(`/allblogs`)
      .then((res) => {
        setBlog(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [useaxiossecure]);

  // Category color mapping
  const categoryColors = {
    travel: "bg-teal-600 text-white",
    business: "bg-indigo-600 text-white",
    marketing: "bg-rose-600 text-white",
    tech: "bg-sky-600 text-white",
    health: "bg-emerald-600 text-white",
    finance: "bg-yellow-600 text-black",
    tutorials: "bg-cyan-600 text-black",
  };

  return (
    <div className="w-full max-w-7xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8 text-center">All Blogs</h1>

      {/* Loading Spinner */}
      {loading && (
        <div className="flex justify-center items-center h-64">
          <span className="loading loading-spinner text-primary loading-lg"></span>
        </div>
      )}

      {/* No Data */}
      {!loading && blogs.length === 0 && (
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">No Blogs Found</h2>
            <p className="text-gray-500">Check back later for new blogs!</p>
          </div>
        </div>
      )}

      {/* Blogs Grid */}
      {!loading && blogs.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => {
            const badgeClass =
              categoryColors[blog.category?.toLowerCase()] ||
              "bg-gray-800 text-white";

            return (
              <div
                key={blog._id}
                className="card w-full bg-base-200 shadow-lg rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300"
              >
                <div className="relative">
                  {blog.blogPhoto && (
                    <img
                      src={blog.blogPhoto}
                      alt={blog.title}
                      className="w-full h-48 sm:h-56 md:h-64 object-cover"
                    />
                  )}
                  <span
                    className={`absolute top-3 left-3 inline-flex items-center ${badgeClass} px-3 py-1 rounded-full text-xs sm:text-sm font-medium shadow-md`}
                    aria-label={`Category: ${blog.category}`}
                  >
                    {blog.category}
                  </span>
                </div>
                <div className="card-body">
                  <h2 className="card-title">{blog.title}</h2>
                  <p className="text-sm text-gray-700">{blog.shortDesc}</p>
                  <div className="card-actions justify-end mt-4">
                    <Link
                      href={`/page/blogs/${blog._id}`}
                      className="btn btn-primary btn-sm"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default page;
